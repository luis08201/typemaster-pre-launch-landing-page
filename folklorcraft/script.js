(() => {
  'use strict';

  const open = document.getElementById('open-demo');
  const panel = document.getElementById('demo');
  const form = document.getElementById('demo-form');
  const controls = document.getElementById('demo-controls');
  const email = document.getElementById('demo-email');
  const error = document.getElementById('demo-error');
  const announcement = document.getElementById('demo-announcement');
  const status = document.getElementById('demo-status');

  function clearError() {
    error.textContent = '';
    announcement.textContent = '';
    email.removeAttribute('aria-invalid');
    email.setAttribute('aria-describedby', 'demo-note');
  }

  // Attach the cancellation before enabling any registration controls.
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!email.validity.valid) {
      const message = email.validity.valueMissing
        ? 'Introduce tu correo electrónico'
        : 'Introduce un correo electrónico válido';
      status.textContent = '';
      error.textContent = message;
      email.setAttribute('aria-invalid', 'true');
      email.setAttribute('aria-describedby', 'demo-note demo-error');
      // A new focus announces the associated error; use the live region
      // instead if focus is already on the field (implicit submission).
      if (document.activeElement === email) announcement.textContent = message;
      else {
        announcement.textContent = '';
        email.focus();
      }
      return;
    }

    form.reset();
    clearError();
    status.textContent = 'Demostración completada. No se enviará ningún aviso';
  });

  email.addEventListener('input', () => {
    status.textContent = '';
    // Retire feedback from the previous submission; revalidate only on submit.
    if (email.hasAttribute('aria-invalid')) clearError();
  });

  open.addEventListener('click', () => {
    panel.hidden = false;
    open.setAttribute('aria-expanded', 'true');
    email.focus();
  });

  const headerOrder = document.getElementById('header-order');
  headerOrder.addEventListener('click', () => open.click());
  headerOrder.disabled = false;
  controls.disabled = false;
  open.disabled = false;
})();

