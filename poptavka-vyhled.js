{
  const form = document.getElementById('inquiry-form');
  const endpoint = form.getAttribute('action');
  const submit = form.querySelector('button[type="submit"]');
  const status = form.querySelector('[role="status"]');
  const fields = [
    {input: form.elements.email, required: 'Uveďte kontaktní e-mail.', invalid: 'Zadejte e-mail ve tvaru jmeno@example.cz.'},
    {input: form.elements.place, required: 'Uveďte obec nebo město stavby.'},
    {input: form.elements.brief, required: 'Stručně popište, co chcete stavět nebo upravit.'},
  ].map(field => ({
    ...field,
    description: field.input.getAttribute('aria-describedby'),
    error: document.getElementById(field.input.id + '-error'),
  }));
  let sending = false;

  function getError({input, required, invalid}) {
    if (!input.value.trim()) return required;
    if (input.validity.typeMismatch) return invalid;
    if (!input.validity.valid) return 'Zkontrolujte zadanou hodnotu.';
    return '';
  }

  function showError({input, error, description}, message) {
    error.textContent = message;
    error.hidden = !message;
    input.setAttribute('aria-invalid', String(Boolean(message)));
    const descriptions = [description, message ? error.id : null].filter(Boolean).join(' ');
    if (descriptions) input.setAttribute('aria-describedby', descriptions);
    else input.removeAttribute('aria-describedby');
  }

  function showStatus(message, state) {
    status.textContent = message;
    status.dataset.state = state;
    if (message) status.scrollIntoView({block: 'nearest'});
  }

  for (const link of document.querySelectorAll('[data-service]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || sending) return;
      form.elements.service.value = link.dataset.service;
      showStatus('', '');
    });
  }

  form.addEventListener('input', () => {
    for (const field of fields) {
      if (!field.error.hidden && !getError(field)) showError(field, '');
    }
    if (!sending) showStatus('', '');
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;

    let firstInvalid;
    for (const field of fields) {
      const message = getError(field);
      showError(field, message);
      if (message) firstInvalid ??= field.input;
    }
    if (firstInvalid) {
      showStatus('', '');
      firstInvalid.focus();
      firstInvalid.scrollIntoView({block: 'nearest'});
      return;
    }

    if (!endpoint) {
      showStatus('Zkušební poptávka je připravená. Údaje zůstaly na stránce.', 'success');
      return;
    }

    sending = true;
    submit.setAttribute('aria-disabled', 'true');
    showStatus('Odesíláme poptávku…', 'pending');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        mode: 'same-origin',
        redirect: 'error',
      });
      if (!response.ok) throw new Error('Údaje nebyly přijaty.');
      showStatus('Poptávka byla doručena. Ozveme se vám na uvedený e-mail.', 'success');
    } catch {
      showStatus('Doručení poptávky se nepodařilo potvrdit. Údaje zůstaly vyplněné. Zkuste odeslání znovu.', 'error');
    } finally {
      sending = false;
      submit.removeAttribute('aria-disabled');
    }
  });

  if (endpoint) {
    submit.querySelector('span').textContent = 'Odeslat poptávku';
  }
  for (const field of fields) showError(field, '');
  form.noValidate = true;
  form.querySelector('fieldset').disabled = false;
}
