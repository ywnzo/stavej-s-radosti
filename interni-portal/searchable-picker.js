'use strict';

const pickerChoiceLabel = choice => choice.detail ? choice.title + ' · ' + choice.detail : choice.title;
function searchablePicker(name, label, placeholder, searchLabel, resultsLabel, { initial, autofocus = true, required = false, id = name + '-picker' } = {}) {
  return '<div class="field catalog-picker"><label id="' + id + '-label" for="' + id + '-trigger">' +
    esc(label) + (required ? ' *' : '') + '</label>' +
    '<button type="button" class="catalog-picker-trigger" id="' + id + '-trigger" popovertarget="' + id + '-options" aria-labelledby="' +
    id + '-label ' + id + '-value"' + (autofocus ? ' autofocus' : '') + '><span id="' + id + '-value">' +
    esc(initial ? pickerChoiceLabel(initial) : placeholder) + '</span></button>' +
    '<input type="hidden" name="' + name + '" value="' + esc(initial?.value) + '" data-picker-value>' +
    '<div id="' + id + '-options" class="catalog-picker-options" popover="auto">' +
    '<div class="catalog-picker-search"><input type="search" aria-label="' + esc(searchLabel) + '" placeholder="' + esc(searchLabel) + '" autocomplete="off" autofocus></div>' +
    '<div class="catalog-picker-results" role="group" aria-label="' + esc(resultsLabel) + '"></div></div></div>';
}
function mountSearchablePicker(dialog, name, choicesFor, emptyMessage, native) {
  const trigger = native ? native.previousElementSibling : dialog.querySelector('#' + CSS.escape(name + '-picker-trigger'));
  const picker = trigger.closest('.catalog-picker');
  const dropdown = picker.querySelector('.catalog-picker-options');
  const search = dropdown.querySelector('input');
  const results = dropdown.querySelector('.catalog-picker-results');
  const form = trigger.form;
  const selected = native ?? form.elements.namedItem(name);
  const submit = form.querySelector('button.primary');
  const syncSubmit = () => {
    if (!native) submit.disabled = Array.from(form.querySelectorAll('[data-picker-value]')).some(input => !input.value);
  };
  syncSubmit();
  let choices = [];

  function renderChoices() {
    choices = choicesFor(search.value);
    results.innerHTML = choices.map((choice, index) =>
      '<button type="button" data-picker-choice="' + index + '" aria-pressed="' + (choice.value === selected.value) +
      '"><span>' + esc(choice.title) + '</span>' + (choice.detail ? '<small>' + esc(choice.detail) + '</small>' : '') + '</button>'
    ).join('') || '<p class="empty" role="status">' + esc(emptyMessage) + '</p>';
    results.scrollTop = 0;
  }
  dropdown.addEventListener('beforetoggle', event => {
    if (event.newState !== 'open') return;
    search.value = '';
    renderChoices();
  });
  search.addEventListener('input', event => {
    if (!event.isComposing) renderChoices();
    event.stopPropagation();
  });
  results.addEventListener('click', event => {
    const option = event.target.closest('[data-picker-choice]');
    if (!option) return;
    const choice = choices[Number(option.dataset.pickerChoice)];
    selected.value = choice.value;
    trigger.firstElementChild.textContent = pickerChoiceLabel(choice);
    syncSubmit();
    dropdown.hidePopover();
    trigger.focus();
    if (native) {
      native.dispatchEvent(new Event('input', { bubbles: true }));
      if (native.isConnected) native.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
  dropdown.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dropdown.hidePopover();
      trigger.focus();
      return;
    }
    const choices = [...results.querySelectorAll('button')];
    if (event.target === search && event.key === 'Enter') {
      event.preventDefault();
      choices[0]?.click();
      return;
    }
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    const current = choices.indexOf(event.target);
    if (event.key === 'ArrowUp' && current === 0) search.focus();
    else if (event.key === 'ArrowUp' && current < 0) choices.at(-1)?.focus();
    else choices[current + (event.key === 'ArrowDown' ? 1 : -1)]?.focus();
  });
  picker.addEventListener('focusout', event => {
    if (event.relatedTarget && !picker.contains(event.relatedTarget) && dropdown.matches(':popover-open')) dropdown.hidePopover();
  });
}
function mountPersonPickers(root) {
  if (!('showPopover' in HTMLElement.prototype)) return;
  for (const select of root.querySelectorAll('select[data-person-picker]:not([hidden])')) {
    const label = select.labels?.[0];
    const wrapper = select.closest('.field');
    if (!label || !wrapper || !select.form) continue;
    const id = select.id + '-person-picker';
    const template = document.createElement('template');
    template.innerHTML = searchablePicker(select.name, label.textContent, '', 'Hledat osobu', 'Osoby', { id, autofocus: false });
    const trigger = template.content.querySelector('button');
    const popover = template.content.querySelector('[popover]');
    const value = trigger.firstElementChild;
    label.id ||= id + '-label';
    label.htmlFor = trigger.id;
    trigger.setAttribute('aria-labelledby', label.id + ' ' + value.id);
    select.before(trigger);
    select.after(popover);
    select.hidden = true;
    wrapper.classList.add('catalog-picker', 'person-picker');
    const error = select.form.querySelector('.form-error');
    const sync = () => {
      value.textContent = select.selectedOptions[0]?.textContent ?? 'Vyberte osobu';
      trigger.removeAttribute('aria-invalid');
      if (select.value && error?.textContent === 'Vyberte osobu.') error.textContent = '';
    };
    sync();
    select.addEventListener('change', sync);
    select.form.addEventListener('reset', () => setTimeout(sync, 0));
    select.addEventListener('invalid', event => {
      event.preventDefault();
      trigger.setAttribute('aria-invalid', 'true');
      if (error) error.textContent = 'Vyberte osobu.';
      trigger.focus();
    });
    mountSearchablePicker(root, select.name, query =>
      Array.from(select.options).filter(item => !item.disabled && (!select.required || item.value) &&
        (!query || normalizePersonPicker(item.textContent).includes(normalizePersonPicker(query.trim()))))
        .map(item => ({ value: item.value, title: item.textContent })),
    'Žádná osoba nenalezena.', select);
  }
}

const normalizePersonPicker = value => String(value).normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
