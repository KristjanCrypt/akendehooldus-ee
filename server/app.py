#!/usr/bin/env python3
"""akendehooldus.ee — static site + quote request endpoint.

Serves the built Astro site from ``dist/`` and accepts POST /api/quote as
multipart/form-data, validates it, and hands the message to SMTP.

Configuration lives in the environment (optionally a .env file next to this
folder). Without SMTP_HOST the endpoint answers 503 not_configured — it never
pretends a message was sent.
"""

from __future__ import annotations

import base64
import html
import json
import os
import re
import smtplib
import ssl
import sys
import threading
import time
from collections import defaultdict, deque
from email import policy
from email.message import EmailMessage
from email.parser import BytesParser
from email.utils import formatdate, make_msgid
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

PROJECT = Path(__file__).resolve().parent.parent
DIST = PROJECT / 'dist'
ENV_FILE = PROJECT / '.env'

MAX_BODY = 16 * 1024 * 1024       # hard ceiling before parsing
MAX_FILES = 3
MAX_FILE = 5 * 1024 * 1024
MAX_TOTAL_FILES = 12 * 1024 * 1024
MAX_MESSAGE = 800
RATE_WINDOW = 600                 # seconds
RATE_MAX = 5                      # requests per IP per window

ALLOWED_LOCALES = {'et', 'en', 'fi'}
LOCALE_NAMES = {'et': 'Eesti', 'en': 'English', 'fi': 'Suomi'}

MAGIC = {
    'image/jpeg': (b'\xff\xd8\xff',),
    'image/png': (b'\x89PNG\r\n\x1a\n',),
    'image/webp': (b'RIFF',),
}

_hits: dict[str, deque[float]] = defaultdict(deque)
_hits_lock = threading.Lock()


# --------------------------------------------------------------------- env

def load_env() -> None:
    """Read .env without overriding variables already set by the process."""
    if not ENV_FILE.exists():
        return
    for raw in ENV_FILE.read_text(encoding='utf-8').splitlines():
        line = raw.strip()
        if not line or line.startswith('#') or '=' not in line:
            continue
        key, value = line.split('=', 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        os.environ.setdefault(key, value)


def smtp_config() -> dict[str, str] | None:
    host = os.environ.get('SMTP_HOST', '').strip()
    if not host:
        return None
    port = os.environ.get('SMTP_PORT', '587').strip() or '587'
    security = os.environ.get('SMTP_SECURITY', 'starttls').strip().lower()
    if security not in {'starttls', 'ssl', 'none'}:
        security = 'starttls'
    return {
        'host': host,
        'port': port,
        'security': security,
        'user': os.environ.get('SMTP_USER', '').strip(),
        'password': os.environ.get('SMTP_PASS', ''),
        'sender': os.environ.get('QUOTE_FROM', 'Akendehooldus <info@akendehooldus.ee>').strip(),
        'recipient': os.environ.get('QUOTE_TO', 'info@akendehooldus.ee').strip(),
    }


# -------------------------------------------------------------- validation

EMAIL_RE = re.compile(r'^[^@\s]+@[^@\s]+\.[^@\s]{2,}$')
PHONE_RE = re.compile(r'^[+0-9()\s.\-]+$')


def clean(value: str) -> str:
    """Collapse whitespace and drop control characters (header injection)."""
    value = value.replace('\r', ' ').replace('\n', ' ')
    value = ''.join(ch for ch in value if ch == '\t' or ord(ch) >= 32)
    return re.sub(r'\s+', ' ', value).strip()


def validate(fields: dict[str, str], files: list[dict]) -> dict[str, str]:
    errors: dict[str, str] = {}

    name = clean(fields.get('name', ''))
    if len(name) < 2:
        errors['name'] = 'required'
    elif len(name) > 120:
        errors['name'] = 'too_long'

    email = clean(fields.get('email', ''))
    if not email:
        errors['email'] = 'required'
    elif len(email) > 200 or not EMAIL_RE.match(email):
        errors['email'] = 'invalid'

    phone = clean(fields.get('phone', ''))
    digits = re.sub(r'\D', '', phone)
    if not phone:
        errors['phone'] = 'required'
    elif not PHONE_RE.match(phone) or not (6 <= len(digits) <= 15):
        errors['phone'] = 'invalid'

    location = clean(fields.get('location', ''))
    if len(location) > 120:
        errors['location'] = 'too_long'

    message = fields.get('message', '').strip()
    if len(message) < 2:
        errors['message'] = 'required'
    elif len(message) > MAX_MESSAGE:
        errors['message'] = 'too_long'

    if len(files) > MAX_FILES:
        errors['files'] = 'too_many'
    else:
        total = 0
        for item in files:
            if len(item['content']) > MAX_FILE:
                errors['files'] = 'too_big'
                break
            total += len(item['content'])
            if not looks_like_image(item['content'], item['type']):
                errors['files'] = 'type'
                break
        else:
            if total > MAX_TOTAL_FILES:
                errors['files'] = 'total'

    return errors


def looks_like_image(content: bytes, declared: str) -> bool:
    if declared not in MAGIC:
        return False
    if content.startswith(MAGIC[declared][0]):
        return True
    # Some browsers send an empty type for .webp
    return declared == 'image/webp' and content[:4] == b'RIFF' and content[8:12] == b'WEBP'


# ------------------------------------------------------------------ letters

def build_message(fields: dict[str, str], files: list[dict], cfg: dict[str, str]) -> EmailMessage:
    name = clean(fields.get('name', ''))
    email = clean(fields.get('email', ''))
    phone = clean(fields.get('phone', ''))
    location = clean(fields.get('location', ''))
    message = fields.get('message', '').strip()
    locale = fields.get('locale', 'et')
    if locale not in ALLOWED_LOCALES:
        locale = 'et'

    body = '\n'.join(
        [
            'Uus pakkumispäring akendehooldus.ee lehelt',
            '',
            f'Nimi:       {name}',
            f'E-post:     {email}',
            f'Telefon:    {phone}',
            f'Asukoht:    {location or "—"}',
            f'Keel:       {LOCALE_NAMES[locale]} ({locale})',
            f'Fotosid:    {len(files)}',
            '',
            'Sõnum:',
            message,
            '',
        ]
    )

    msg = EmailMessage()
    msg['Subject'] = f'Pakkumispäring — {name}' + (f' ({location})' if location else '')
    msg['From'] = cfg['sender']
    msg['To'] = cfg['recipient']
    msg['Reply-To'] = email
    msg['Date'] = formatdate(localtime=True)
    msg['Message-ID'] = make_msgid(domain='akendehooldus.ee')
    msg.set_content(body, charset='utf-8')

    for item in files:
        filename = re.sub(r'[^\w.\-() ]+', '_', item['filename'])[:120] or 'foto.jpg'
        msg.add_attachment(
            item['content'],
            maintype=item['type'].split('/')[0],
            subtype=item['type'].split('/')[1],
            filename=filename,
        )

    return msg


def send_message(msg: EmailMessage, cfg: dict[str, str]) -> None:
    context = ssl.create_default_context()
    if cfg['security'] == 'ssl':
        server: smtplib.SMTP = smtplib.SMTP_SSL(cfg['host'], int(cfg['port']), timeout=25, context=context)
    else:
        server = smtplib.SMTP(cfg['host'], int(cfg['port']), timeout=25)

    try:
        server.ehlo()
        if cfg['security'] == 'starttls':
            server.starttls(context=context)
            server.ehlo()
        if cfg['user']:
            server.login(cfg['user'], cfg['password'])
        server.send_message(msg)
    finally:
        try:
            server.quit()
        except Exception:  # noqa: BLE001 — the message may already be accepted
            pass


# ------------------------------------------------------------------- server

class Handler(SimpleHTTPRequestHandler):
    server_version = 'akendehooldus/1.0'

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIST), **kwargs)

    # -------------------------------------------------------------- utils
    def log_message(self, format: str, *args) -> None:  # noqa: A002,D401
        sys.stderr.write('%s  %s\n' % (time.strftime('%H:%M:%S'), format % args))

    def client_ip(self) -> str:
        # Only trust a proxy header when the deployment says it sits behind one,
        # otherwise anyone could rotate the rate-limit bucket by sending it.
        if os.environ.get('TRUST_PROXY', '0') == '1':
            forwarded = self.headers.get('CF-Connecting-IP') or self.headers.get('X-Forwarded-For')
            if forwarded:
                return forwarded.split(',')[0].strip()
        return self.client_address[0]

    def send_json(self, status: int, payload: dict) -> None:
        raw = json.dumps(payload, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(raw)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.end_headers()
        self.wfile.write(raw)

    def send_html(self, status: int, title: str, text: str, phone: str) -> None:
        page = f"""<!doctype html><html lang="et"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title>
<body style="margin:0;background:#0d151d;color:#f4ecdf;font:16px/1.55 system-ui,sans-serif">
<div style="max-width:34rem;margin:12vh auto;padding:0 1.4rem">
<p style="letter-spacing:.2em;font-size:.7rem;text-transform:uppercase;color:#e8a33c">akendehooldus.ee</p>
<h1 style="font-size:1.6rem;line-height:1.2">{html.escape(title)}</h1>
<p style="color:rgba(244,236,223,.76)">{html.escape(text)}</p>
<p style="color:rgba(244,236,223,.76)">Või helista <a style="color:#f4ecdf" href="tel:{phone}">{phone}</a></p>
<p><a style="color:#f4ecdf" href="/">← Avaleht</a></p>
</div></body></html>"""
        raw = page.encode()
        self.send_response(status)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def wants_html(self) -> bool:
        return 'text/html' in (self.headers.get('Accept') or '')

    def rate_limited(self, ip: str) -> bool:
        now = time.time()
        with _hits_lock:
            bucket = _hits[ip]
            while bucket and now - bucket[0] > RATE_WINDOW:
                bucket.popleft()
            if len(bucket) >= RATE_MAX:
                return True
            bucket.append(now)
            return False

    # --------------------------------------------------------------- post
    def do_POST(self) -> None:  # noqa: N802
        if urlsplit(self.path).path != '/api/quote':
            self.send_json(HTTPStatus.NOT_FOUND, {'ok': False, 'code': 'not_found'})
            return

        ip = self.client_ip()
        if self.rate_limited(ip):
            self.send_json(HTTPStatus.TOO_MANY_REQUESTS, {'ok': False, 'code': 'rate_limited'})
            return

        ctype = self.headers.get('Content-Type', '')
        if not ctype.startswith('multipart/form-data'):
            self.send_json(HTTPStatus.BAD_REQUEST, {'ok': False, 'code': 'bad_request'})
            return

        try:
            length = int(self.headers.get('Content-Length', '0'))
        except ValueError:
            length = 0
        if length <= 0:
            self.send_json(HTTPStatus.LENGTH_REQUIRED, {'ok': False, 'code': 'bad_request'})
            return
        if length > MAX_BODY:
            self.send_json(HTTPStatus.REQUEST_ENTITY_TOO_LARGE, {'ok': False, 'code': 'too_large'})
            return

        body = self.rfile.read(length)
        fields, files = self.parse_body(body, ctype)

        # Honeypot: a filled hidden field is a bot. Answer 200 so it stops retrying,
        # but drop it silently.
        if clean(fields.get('website', '')):
            self.log_message('honeypot triggered from %s — dropped', ip)
            self.send_json(HTTPStatus.OK, {'ok': True})
            return

        errors = validate(fields, files)
        if errors:
            self.send_json(
                HTTPStatus.BAD_REQUEST,
                {'ok': False, 'code': 'invalid', 'errors': errors},
            )
            return

        cfg = smtp_config()
        if cfg is None:
            self.log_message('quote from %s rejected: SMTP not configured', ip)
            if self.wants_html():
                self.send_html(
                    HTTPStatus.SERVICE_UNAVAILABLE,
                    'Vormi saatmine ei ole veel seadistatud.',
                    'Palun helista meile — vastame kohe.',
                    '+372 5633 4505',
                )
            else:
                self.send_json(
                    HTTPStatus.SERVICE_UNAVAILABLE,
                    {'ok': False, 'code': 'not_configured'},
                )
            return

        try:
            message = build_message(fields, files, cfg)
            send_message(message, cfg)
        except Exception as exc:  # noqa: BLE001 — surface any transport failure
            self.log_message('SMTP failure for %s: %s', clean(fields.get('email', '')), exc)
            if self.wants_html():
                self.send_html(
                    HTTPStatus.BAD_GATEWAY,
                    'Päringut ei õnnestunud saata.',
                    'Proovi uuesti või helista meile.',
                    '+372 5633 4505',
                )
            else:
                self.send_json(HTTPStatus.BAD_GATEWAY, {'ok': False, 'code': 'send_failed'})
            return

        self.log_message(
            'quote accepted: %s (%s), %d photo(s), %d chars, locale %s',
            clean(fields.get('email', '')),
            ip,
            len(files),
            len(fields.get('message', '')),
            fields.get('locale', 'et'),
        )
        if self.wants_html():
            self.send_html(
                HTTPStatus.OK,
                'Aitäh! Sinu päring on saadetud.',
                'Vaatame selle üle ja võtame sinuga ühendust.',
                '+372 5633 4505',
            )
        else:
            self.send_json(HTTPStatus.OK, {'ok': True})

    # -------------------------------------------------------------- parse
    def parse_body(self, body: bytes, ctype: str) -> tuple[dict[str, str], list[dict]]:
        fields: dict[str, str] = {}
        files: list[dict] = []
        try:
            raw = f'Content-Type: {ctype}\r\nMIME-Version: 1.0\r\n\r\n'.encode() + body
            msg = BytesParser(policy=policy.default).parsebytes(raw)
            if not msg.is_multipart():
                return fields, files
            for part in msg.iter_parts():
                name = str(part.get_param('name', header='content-disposition') or '')
                if not name:
                    continue
                decoded = part.get_payload(decode=True)
                payload = decoded if isinstance(decoded, bytes) else b''
                filename = part.get_filename()
                if filename:
                    if name == 'files':
                        files.append(
                            {
                                'filename': filename,
                                'content': payload,
                                'type': (part.get_content_type() or '').lower(),
                            }
                        )
                else:
                    charset = part.get_content_charset() or 'utf-8'
                    fields[name] = payload.decode(charset, 'replace')
        except Exception as exc:  # noqa: BLE001 — malformed uploads are just invalid
            self.log_message('multipart parse error: %s', exc)
        return fields, files


def main() -> None:
    load_env()
    if not DIST.exists():
        sys.exit(f'dist/ missing — run `npm run build` first ({DIST})')

    host = os.environ.get('HOST', '127.0.0.1')
    port = int(os.environ.get('PORT', '4321'))
    cfg = smtp_config()

    server = ThreadingHTTPServer((host, port), Handler)
    server.daemon_threads = True

    print(f'akendehooldus.ee on http://{host}:{port}')
    if cfg:
        print(f'SMTP: {cfg["host"]}:{cfg["port"]} ({cfg["security"]}) → {cfg["recipient"]}')
    else:
        print('SMTP: not configured — the form will answer 503 and offer the phone number')
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.shutdown()


if __name__ == '__main__':
    main()
