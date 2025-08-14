
function validateForm() {
  const inputs = document.querySelectorAll('input, select');
  inputs.forEach(input => {
    input.classList.remove('is-invalid', 'is-valid');
  });
  document.getElementById('password-error').classList.add('d-none');
  document.getElementById('mobile-error').classList.add('d-none');

  let valid = true;

  ['country', 'state', 'city'].forEach(id => {
    const el = document.getElementById(id);
    if (!el.value) {
      el.classList.add('is-invalid');
      valid = false;
    } else {
      el.classList.add('is-valid');
    }
  });

  const mobileInput = document.getElementById('mobile');
  const mobileVal = mobileInput.value.trim();
  if (!/^\d{10}$/.test(mobileVal)) {
    mobileInput.classList.add('is-invalid');
    document.getElementById('mobile-error').classList.remove('d-none');
    valid = false;
  } else {
    mobileInput.classList.add('is-valid');
  }

  const currentPass = document.getElementById('currentPassword').value;
  const newPass = document.getElementById('newPassword').value;
  const confirmPass = document.getElementById('confirmNewPassword').value;
  const passwordError = document.getElementById('password-error');

  
  const specialCharRegex = /[^a-zA-Z0-9]/;
  const letterCount = (newPass.match(/[a-zA-Z]/g) || []).length;

  if (newPass !== confirmPass) {
    passwordError.textContent = "New password and Confirm password do not match.";
    passwordError.classList.remove('d-none');
    document.getElementById('newPassword').classList.add('is-invalid');
    document.getElementById('confirmNewPassword').classList.add('is-invalid');
    valid = false;
  } else if (newPass.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters long.";
    passwordError.classList.remove('d-none');
    document.getElementById('newPassword').classList.add('is-invalid');
    valid = false;
  } else if (!specialCharRegex.test(newPass)) {
    passwordError.textContent = "Password must contain at least one special character.";
    passwordError.classList.remove('d-none');
    document.getElementById('newPassword').classList.add('is-invalid');
    valid = false;
  } else if (letterCount < 3) {
    passwordError.textContent = "Password must contain at least 3 letters.";
    passwordError.classList.remove('d-none');
    document.getElementById('newPassword').classList.add('is-invalid');
    valid = false;
  } else {
    // Password valid
    document.getElementById('newPassword').classList.add('is-valid');
    document.getElementById('confirmNewPassword').classList.add('is-valid');
  }

  
  return valid; 
}

