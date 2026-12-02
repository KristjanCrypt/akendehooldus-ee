const ALLOWED = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE = 5 * 1024 * 1024;
const MAX_TOTAL = 12 * 1024 * 1024;
const MAX_FILES = 3;
const MAX_MESSAGE = 800;

type Strings = Record<string, string>;

function initQuoteForm(form: HTMLFormElement): void {
  const i18n: Strings = JSON.parse(form.dataset.i18n ?? '{}');
  const fileInput = form.querySelector<HTMLInputElement>('[data-file-input]');
  const fileList = form.querySelector<HTMLElement>('[data-file-list]');
  const counter = form.querySelector<HTMLElement>('[data-counter]');
  const message = form.querySelector<HTMLTextAreaElement>('[data-message]');
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]');
  const submitLabel = form.querySelector<HTMLElement>('[data-submit-label]');
  const status = form.querySelector<HTMLElement>('[data-status]');
  const done = form.parentElement?.querySelector<HTMLElement>('[data-done]');
  const again = form.parentElement?.querySelector<HTMLButtonElement>('[data-again]');
  const dialog = document.querySelector<HTMLDialogElement>('[data-quote-dialog]');

  if (!fileInput || !fileList || !submit || !status || !done || !message) return;

  const picked: File[] = [];
  let busy = false;
  let sent = false;

  /* ---------------------------------------------------------- helpers */

  const fieldOf = (name: string): HTMLInputElement | HTMLTextAreaElement | null =>
    form.querySelector(`[name="${name}"]`);

  const errorBox = (name: string): HTMLElement | null =>
    form.querySelector(`[data-error-for="${name}"]`);

  const setError = (name: string, text: string | null): void => {
    const box = errorBox(name);
    const input = fieldOf(name);
    if (!box) return;
    box.textContent = text ?? '';
    box.hidden = !text;
    if (input) {
      if (text) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
  };

  const clearErrors = (): void => {
    form.querySelectorAll<HTMLElement>('[data-error-for]').forEach((box) => {
      box.hidden = true;
      box.textContent = '';
    });
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  };

  const say = (text: string, tone: 'error' | 'info' = 'error'): void => {
    status.textContent = text;
    status.dataset.tone = tone;
    status.hidden = !text;
  };

  const totalSize = (): number => picked.reduce((sum, file) => sum + file.size, 0);

  const renderFiles = (): void => {
    fileList.innerHTML = '';
    picked.forEach((file, index) => {
      const item = document.createElement('li');
      item.className = 'quote__file';

      const name = document.createElement('span');
      name.className = 'quote__file-name';
      name.textContent = file.name;

      const size = document.createElement('span');
      size.className = 'quote__file-size';
      size.textContent = `${(file.size / 1024).toFixed(0)} kB`;

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'quote__file-remove';
      remove.textContent = i18n.remove ?? 'Remove';
      remove.setAttribute('aria-label', `${i18n.remove ?? 'Remove'}: ${file.name}`);
      remove.addEventListener('click', () => {
        picked.splice(index, 1);
        renderFiles();
        setError('files', null);
      });

      item.append(name, size, remove);
      fileList.append(item);
    });
    fileList.hidden = picked.length === 0;
  };

  const updateCount = (): void => {
    if (counter) counter.textContent = `${message.value.length} / ${MAX_MESSAGE}`;
  };

  const resetAll = (): void => {
    form.reset();
    picked.length = 0;
    renderFiles();
    updateCount();
    clearErrors();
    say('');
    done.hidden = true;
    form.hidden = false;
    const body = dialog?.querySelector<HTMLElement>('.qdialog__body');
    if (body) body.scrollTop = 0;
  };

  /* ----------------------------------------------------------- events */

  message.addEventListener('input', updateCount);
  updateCount();

  // A field stops looking broken as soon as the visitor starts fixing it.
  (['name', 'email', 'phone', 'message'] as const).forEach((key) => {
    fieldOf(key)?.addEventListener('input', () => setError(key, null));
  });

  fileInput.addEventListener('change', () => {
    const incoming = Array.from(fileInput.files ?? []);
    let problem: string | null = null;

    for (const file of incoming) {
      if (picked.length >= MAX_FILES) {
        problem = i18n.tooMany ?? null;
        break;
      }
      if (!ALLOWED.includes(file.type)) {
        problem = i18n.badType ?? null;
        continue;
      }
      if (file.size > MAX_FILE) {
        problem = i18n.tooBig ?? null;
        continue;
      }
      if (totalSize() + file.size > MAX_TOTAL) {
        problem = i18n.total ?? null;
        continue;
      }
      if (picked.some((f) => f.name === file.name && f.size === file.size)) continue;
      picked.push(file);
    }

    // Allow picking the same file again after removing it.
    fileInput.value = '';
    renderFiles();
    setError('files', problem);
  });

  /* ------------------------------------------------------- validation */

  const emailOk = (value: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

  const phoneOk = (value: string): boolean => {
    const digits = value.replace(/\D/g, '');
    return /^[+0-9()\s.-]+$/.test(value) && digits.length >= 6 && digits.length <= 15;
  };

  const validate = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    const name = fieldOf('name')?.value.trim() ?? '';
    const email = fieldOf('email')?.value.trim() ?? '';
    const phone = fieldOf('phone')?.value.trim() ?? '';
    const body = message.value.trim();

    if (name.length < 2) errors.name = 'required';
    if (!emailOk(email)) errors.email = 'invalid';
    if (!phoneOk(phone)) errors.phone = 'invalid';
    if (body.length < 2) errors.message = 'required';
    if (picked.length > MAX_FILES) errors.files = 'too_many';

    return errors;
  };

  // The server answers with codes; the wording stays in the page language.
  const codeText: Record<string, Record<string, string>> = {
    name: { required: i18n.name ?? '', too_long: i18n.name ?? '' },
    email: { required: i18n.email ?? '', invalid: i18n.email ?? '' },
    phone: { required: i18n.phone ?? '', invalid: i18n.phone ?? '' },
    message: { required: i18n.message ?? '', too_long: i18n.message ?? '' },
    location: { too_long: i18n.validation ?? '' },
    files: {
      too_many: i18n.tooMany ?? '',
      too_big: i18n.tooBig ?? '',
      type: i18n.badType ?? '',
      total: i18n.total ?? '',
    },
  };

  const showErrors = (errors: Record<string, string>): void => {
    Object.entries(errors).forEach(([field, code]) =>
      setError(field, codeText[field]?.[code] ?? i18n.validation ?? ''),
    );
    const first = form.querySelector<HTMLElement>('[aria-invalid="true"]');
    first?.focus({ preventScroll: false });
    first?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };

  const setBusy = (state: boolean): void => {
    busy = state;
    submit.disabled = state;
    form.setAttribute('aria-busy', String(state));
    if (submitLabel) submitLabel.textContent = state ? (i18n.sending ?? '…') : (i18n.submit ?? 'Send');
  };

  /* ----------------------------------------------------------- submit */

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (busy) return;

    clearErrors();
    say('');

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      showErrors(errors);
      say(i18n.validation ?? '', 'error');
      return;
    }

    const payload = new FormData();
    (['name', 'email', 'phone', 'location'] as const).forEach((key) => {
      payload.append(key, fieldOf(key)?.value.trim() ?? '');
    });
    payload.append('message', message.value.trim());
    payload.append('locale', fieldOf('locale')?.value ?? 'et');
    payload.append('website', fieldOf('website')?.value ?? '');
    picked.forEach((file) => payload.append('files', file, file.name));

    setBusy(true);

    fetch(form.action, {
      method: 'POST',
      body: payload,
      headers: { Accept: 'application/json' },
    })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (response.ok && data.ok === true) {
          sent = true;
          form.hidden = true;
          done.hidden = false;
          done.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          return;
        }
        if (response.status === 429) {
          say(data.message ?? i18n.rate ?? '', 'error');
        } else if (data.code === 'not_configured') {
          say(i18n.notConfigured ?? '', 'error');
        } else if (data.errors && typeof data.errors === 'object') {
          showErrors(data.errors as Record<string, string>);
          say(i18n.validation ?? '', 'error');
        } else {
          say(i18n.generic ?? '', 'error');
        }
      })
      .catch(() => {
        say(i18n.network ?? '', 'error');
      })
      .finally(() => {
        setBusy(false);
      });
  });

  again?.addEventListener('click', () => {
    resetAll();
    setBusy(false);
    fieldOf('name')?.focus({ preventScroll: true });
  });

  /* ----------------------------------------------------------- dialog */

  if (!dialog) return;

  let opener: HTMLElement | null = null;
  let savedScroll = 0;

  const unlockPage = (): void => {
    document.documentElement.classList.remove('is-quote-open');
    document.dispatchEvent(new CustomEvent('quote:close'));
  };

  /** Closes the dialog and always releases the page lock, whatever state it is in. */
  const closeDialog = (): void => {
    const wasOpen = dialog.open || dialog.hasAttribute('open');
    if (!wasOpen) {
      // Nothing to close — but a stale lock would freeze the whole page.
      unlockPage();
      return;
    }

    try {
      if (dialog.open) dialog.close();
    } catch {
      /* older engines: fall through to removing the attribute */
    }
    dialog.removeAttribute('open');
    dialog.classList.remove('is-fallback');

    unlockPage();
    window.scrollTo(0, savedScroll);
    opener?.focus({ preventScroll: true });

    if (sent) {
      resetAll();
      sent = false;
    }
  };

  const openDialog = (trigger: HTMLElement): void => {
    opener = trigger;
    savedScroll = window.scrollY;
    document.dispatchEvent(new CustomEvent('quote:open'));

    if (!dialog.open && !dialog.hasAttribute('open')) {
      try {
        dialog.showModal();
      } catch {
        // Engines without showModal(): render it as a fixed overlay instead of
        // leaving a lock with nothing on screen.
        dialog.setAttribute('open', '');
        dialog.classList.add('is-fallback');
      }
    }

    // Lock only once the dialog is actually there, so a failed open can never
    // freeze the page.
    document.documentElement.classList.add('is-quote-open');
    // Focus the close button, not a field: on phones that would raise the
    // keyboard the moment the dialog appears.
    dialog.querySelector<HTMLElement>('[data-quote-close]')?.focus({ preventScroll: true });
  };

  document.querySelectorAll<HTMLElement>('[data-quote-open]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      openDialog(trigger);
    });
  });

  // Catalogue: open the same form with the chosen part already in the message.
  // Anything the visitor typed stays untouched.
  document.querySelectorAll<HTMLElement>('[data-quote-product]').forEach((button) => {
    button.addEventListener('click', () => {
      const product = button.dataset.quoteProduct ?? '';
      const line = (i18n.productAsk ?? '{product}').replace('{product}', product);
      const current = message.value.trim();
      if (!current) message.value = line;
      else if (!current.includes(product)) message.value = `${current}\n${line}`;
      message.dispatchEvent(new Event('input', { bubbles: true }));
      openDialog(button);
    });
  });

  dialog
    .querySelectorAll('[data-quote-close], [data-quote-close-text]')
    .forEach((button) => button.addEventListener('click', closeDialog));

  // Esc is handled by the platform; intercept so we can restore the page.
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeDialog();
  });

  // Tapping the dimmed backdrop is the gesture people try first on desktop;
  // inside the dialog every click targets a child, so this only fires outside.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });

  // Back/forward cache restores the DOM with the lock class still on <html>.
  // If no dialog is open, release it.
  window.addEventListener('pageshow', () => {
    if (!dialog.open && !dialog.hasAttribute('open')) unlockPage();
  });
}

const quoteForm = document.querySelector<HTMLFormElement>('[data-quote-form]');
if (quoteForm) initQuoteForm(quoteForm);
