function validateForm() {
    const mobile = document.getElementById("mobile").value;
    const error = document.getElementById("mobile-error");
    const regex = /^[6-9]\d{9}$/;
    if (!regex.test(mobile)) {
      error.classList.remove("d-none");
      return false;
    }
    error.classList.add("d-none");
    return true;
  }