// JuanBrgy login + register: show/hide password and client-side validation.
// NOTE: Phase 1 only validates. Saving accounts and real login come in Phase 2 (PHP + MySQL).
lucide.createIcons();

// Show/hide password buttons
document.querySelectorAll('[data-toggle-password]').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.togglePassword);
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    btn.innerHTML = '<i data-lucide="' + (show ? 'eye-off' : 'eye') + '"></i>';
    lucide.createIcons();
  });
});

// Each rule returns an error message, or '' when the field is valid.
const rules = {
  fullName: v => v.trim().length < 3 ? 'Enter your full name.' : '',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address, like juan@email.com.',
  password: v => (v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v)) ? '' : 'Use at least 8 characters with a letter and a number.',
  confirmPassword: (v, form) => v === form.password.value && v !== '' ? '' : 'Passwords do not match.',
  contact: v => /^(09\d{9}|\+639\d{9})$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Enter a valid mobile number, like 09123456789.',
  birthdate: v => {
    if (!v) return 'Select your birthdate.';
    const d = new Date(v), now = new Date();
    return (d > now || now.getFullYear() - d.getFullYear() > 120) ? 'Enter a valid birthdate.' : '';
  },
  address: v => v.trim().length < 5 ? 'Enter your complete address.' : '',
  purok: v => v.trim() === '' ? 'Enter your Purok or Sitio.' : '',
  photo: (v, form) => {
    const f = form.photo.files[0];
    if (!f) return '';
    if (!['image/jpeg', 'image/png'].includes(f.type)) return 'Upload a JPG or PNG image.';
    return f.size > 2 * 1024 * 1024 ? 'Image must be 2 MB or smaller.' : '';
  },
  terms: (v, form) => form.terms.checked ? '' : 'You must agree to continue.',
  loginPassword: v => v === '' ? 'Enter your password.' : ''
};

function check(form, input) {
  const rule = rules[input.name];
  if (!rule) return true;
  const msg = rule(input.value, form);
  const err = document.getElementById(input.name + '-error');
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (err) {
    err.querySelector('span').textContent = msg;
    err.classList.toggle('show', !!msg);
  }
  return !msg;
}

document.querySelectorAll('form[data-validate]').forEach(form => {
  const fields = [...form.querySelectorAll('[name]')].filter(f => rules[f.name]);
  fields.forEach(f => {
    f.addEventListener('blur', () => check(form, f));
    f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(form, f); });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const results = fields.map(f => check(form, f));
    const notice = document.getElementById('formNotice');
    if (results.includes(false)) {
      form.querySelector('[aria-invalid="true"]').focus();
      notice.classList.remove('show');
      return;
    }
    // Phase 2 will replace this with a real PHP form submit.
    notice.classList.add('show');
    notice.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});
