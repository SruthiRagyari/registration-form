// ═══════════════════════════════════════════════════
//  PROGRAM 1 & 2 — Registration Form with Validation
// ═══════════════════════════════════════════════════

// ── Get elements ─────────────────────────────────────
const form          = document.getElementById('regForm');
const pwInput       = document.getElementById('password');
const confirmInput  = document.getElementById('confirm');
const strengthBar   = document.getElementById('strength-bar');
const strengthText  = document.getElementById('strength-text');
const modal         = document.getElementById('modal');

// ── Toggle Password Visibility ────────────────────────
document.getElementById('togglePw').addEventListener('click', function () {
  if (pwInput.type === 'password') {
    pwInput.type = 'text';
    this.textContent = '🙈';
  } else {
    pwInput.type = 'password';
    this.textContent = '👁';
  }
});

document.getElementById('toggleConfirm').addEventListener('click', function () {
  if (confirmInput.type === 'password') {
    confirmInput.type = 'text';
    this.textContent = '🙈';
  } else {
    confirmInput.type = 'password';
    this.textContent = '👁';
  }
});

// ── Password Strength Checker ─────────────────────────
pwInput.addEventListener('input', function () {
  const val = this.value;

  if (val.length === 0) {
    strengthBar.style.width = '0%';
    strengthText.textContent = '';
    return;
  }

  let score = 0;
  if (val.length >= 8)             score++;   // length
  if (/[A-Z]/.test(val))           score++;   // uppercase
  if (/[0-9]/.test(val))           score++;   // number
  if (/[^A-Za-z0-9]/.test(val))   score++;   // special char

  const map = [
    { width: '25%', color: '#ff4d4d', label: '⚠️ Weak' },
    { width: '50%', color: '#ffa500', label: '🔶 Fair' },
    { width: '75%', color: '#f0d000', label: '🔷 Good' },
    { width: '100%',color: '#22c97a', label: '✅ Strong' },
  ];

  const lvl = map[score - 1] || map[0];
  strengthBar.style.width      = lvl.width;
  strengthBar.style.background = lvl.color;
  strengthText.textContent     = lvl.label;
  strengthText.style.color     = lvl.color;
});

// ── Helper: show/clear error ──────────────────────────
function showErr(field, msg) {
  const errEl = document.getElementById('err-' + field);
  const input = document.getElementById(field);
  if (errEl) errEl.textContent = msg;
  if (input) { input.classList.add('invalid'); input.classList.remove('valid'); }
}

function clearErr(field) {
  const errEl = document.getElementById('err-' + field);
  const input = document.getElementById(field);
  if (errEl) errEl.textContent = '';
  if (input) { input.classList.remove('invalid'); input.classList.add('valid'); }
}

function clearAllErrors() {
  ['fullname', 'email', 'phone', 'password', 'confirm', 'gender', 'terms'].forEach(f => {
    const errEl = document.getElementById('err-' + f);
    const input = document.getElementById(f);
    if (errEl) errEl.textContent = '';
    if (input) { input.classList.remove('invalid', 'valid'); }
  });
}

// ── Individual validators ─────────────────────────────
function validateName() {
  const val = document.getElementById('fullname').value.trim();
  if (!val)           { showErr('fullname', '❌ Full name is required.');          return false; }
  if (val.length < 3) { showErr('fullname', '❌ Name must be at least 3 letters.'); return false; }
  clearErr('fullname'); return true;
}

function validateEmail() {
  const val = document.getElementById('email').value.trim();
  const re  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!val)          { showErr('email', '❌ Email is required.');          return false; }
  if (!re.test(val)) { showErr('email', '❌ Enter a valid email address.'); return false; }
  clearErr('email'); return true;
}

function validatePhone() {
  const val = document.getElementById('phone').value.trim();
  if (!val)                    { showErr('phone', '❌ Phone number is required.');        return false; }
  if (!/^\d{10}$/.test(val))  { showErr('phone', '❌ Enter a valid 10-digit number.');   return false; }
  clearErr('phone'); return true;
}

function validatePassword() {
  const val = document.getElementById('password').value;
  if (!val)                           { showErr('password', '❌ Password is required.');                   return false; }
  if (val.length < 8)                 { showErr('password', '❌ At least 8 characters required.');         return false; }
  if (!/[A-Z]/.test(val))             { showErr('password', '❌ Include at least one uppercase letter.');   return false; }
  if (!/[0-9]/.test(val))             { showErr('password', '❌ Include at least one number.');             return false; }
  if (!/[^A-Za-z0-9]/.test(val))     { showErr('password', '❌ Include at least one special character.'); return false; }
  clearErr('password'); return true;
}

function validateConfirm() {
  const pw  = document.getElementById('password').value;
  const val = document.getElementById('confirm').value;
  if (!val)        { showErr('confirm', '❌ Please confirm your password.'); return false; }
  if (val !== pw)  { showErr('confirm', '❌ Passwords do not match.');       return false; }
  clearErr('confirm'); return true;
}

function validateGender() {
  const selected = document.querySelector('input[name="gender"]:checked');
  if (!selected) { document.getElementById('err-gender').textContent = '❌ Please select your gender.'; return false; }
  document.getElementById('err-gender').textContent = ''; return true;
}

function validateTerms() {
  const checked = document.getElementById('terms').checked;
  if (!checked) { document.getElementById('err-terms').textContent = '❌ You must agree to the Terms.'; return false; }
  document.getElementById('err-terms').textContent = ''; return true;
}

// ── Live validation on blur ───────────────────────────
document.getElementById('fullname').addEventListener('blur', validateName);
document.getElementById('email').addEventListener('blur', validateEmail);
document.getElementById('phone').addEventListener('blur', validatePhone);
document.getElementById('password').addEventListener('blur', validatePassword);
document.getElementById('confirm').addEventListener('blur', validateConfirm);

// ── Form submit ───────────────────────────────────────
form.addEventListener('submit', function (e) {
  e.preventDefault();   // stop page reload

  // Run every validator — collect results
  const results = [
    validateName(),
    validateEmail(),
    validatePhone(),
    validatePassword(),
    validateConfirm(),
    validateGender(),
    validateTerms()
  ];

  // Only open modal if ALL fields passed
  const allValid = results.every(r => r === true);
  if (allValid) {
    modal.classList.add('show');   // show success modal
  }
});

// ── Close modal + reset form ──────────────────────────
function closeModal() {
  modal.classList.remove('show');   // hide modal
  form.reset();                     // clear all inputs
  clearAllErrors();                 // remove all error messages
  // Reset strength bar
  strengthBar.style.width = '0%';
  strengthText.textContent = '';
  // Reset toggle buttons
  document.getElementById('togglePw').textContent      = '👁';
  document.getElementById('toggleConfirm').textContent = '👁';
  pwInput.type      = 'password';
  confirmInput.type = 'password';
}
