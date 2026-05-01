let isRegister = false;

const form = document.getElementById("form");
const loginBox = document.getElementById("loginBox");
const registerBox = document.getElementById("registerBox");
const title = document.getElementById("title");
const eyebrow = document.getElementById("eyebrow");
const switchText = document.getElementById("switchText");
const notice = document.getElementById("notice");
const noticeText = document.getElementById("noticeText");
const submitBtn = document.getElementById("submitBtn");
const changeBtn = document.getElementById("changeBtn");
const registerFields = registerBox.querySelectorAll("input");
const loginFields = loginBox.querySelectorAll("input");
const loginIdentity = document.getElementById("loginIdentity");
const loginPassword = document.getElementById("loginPassword");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const registerEmail = document.getElementById("registerEmail");
const phoneNumber = document.getElementById("phoneNumber");
const registerPassword = document.getElementById("registerPassword");
const confirmPassword = document.getElementById("confirmPassword");

const messages = {
  loginEmpty: "Please enter your email/name and password to continue.",
  passwordShort: "Password must be at least 6 characters.",
  registerEmpty: "Please complete all details to create your travel account.",
  invalidEmail: "Please enter a valid email address.",
  phoneWrong: "Please enter a valid phone number.",
  passwordMismatch: "Password and confirm password do not match.",
  serverError: "Unable to connect to the server. Please check XAMPP Apache and MySQL."
};

function showNotice(message, type = "error") {
  const icon = notice.querySelector("i");
  noticeText.textContent = message;
  notice.className = `notice show ${type}`;
  icon.className = type === "success" ? "fa-solid fa-circle-check" : "fa-solid fa-triangle-exclamation";
}

function clearNotice() {
  notice.className = "notice";
  noticeText.textContent = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidPhone(phone) {
  const trimmedPhone = phone.trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, "");
  return /^[+\d][\d\s().-]+$/.test(trimmedPhone) && digitsOnly.length >= 9 && digitsOnly.length <= 15;
}

async function sendAuth(action, payload) {
  const response = await fetch(`api/auth.php?action=${action}`, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json();
  if (!response.ok || data.success === false) {
    throw new Error(data.message || messages.serverError);
  }
  return data;
}

function bindToggle(handler) {
  const toggle = document.getElementById("toggle");
  toggle.addEventListener("click", handler);
  toggle.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handler();
    }
  });
}

function setRequired(fields, required) {
  fields.forEach((field) => {
    if (required) {
      field.setAttribute("required", "required");
    } else {
      field.removeAttribute("required");
    }
  });
}

function showRegister() {
  isRegister = true;
  clearNotice();
  loginBox.classList.remove("active");
  registerBox.classList.add("active");
  eyebrow.textContent = "START FOR FREE";
  title.textContent = "Register";
  switchText.innerHTML = 'Already have an account? <a id="toggle" tabindex="0">Login</a>';
  submitBtn.textContent = "Register";
  changeBtn.textContent = "Login method";
  setRequired(loginFields, false);
  setRequired(registerFields, true);
  bindToggle(showLogin);
}

function showLogin() {
  isRegister = false;
  clearNotice();
  registerBox.classList.remove("active");
  loginBox.classList.add("active");
  eyebrow.textContent = "WELCOME BACK";
  title.textContent = "Login";
  switchText.innerHTML = 'Don\'t have an account? <a id="toggle" tabindex="0">Register</a>';
  submitBtn.textContent = "Login";
  changeBtn.textContent = "Register method";
  setRequired(registerFields, false);
  setRequired(loginFields, true);
  bindToggle(showRegister);
}

function redirectByRole(user) {
  if (user.role === "admin") {
    window.location.href = "admin/dashboard.php";
    return;
  }

  if (user.role === "staff") {
    window.location.href = "staff/dashboard.php";
    return;
  }

  window.location.href = "packages.html";
}

async function validateLogin() {
  const identity = loginIdentity.value.trim();
  const password = loginPassword.value;

  if (!identity || !password) {
    showNotice(messages.loginEmpty);
    return;
  }

  if (password.length < 6) {
    showNotice(messages.passwordShort);
    return;
  }

  try {
    const result = await sendAuth("login", { identity, password });
    showNotice(result.message || "Login successful.", "success");
    window.setTimeout(() => redirectByRole(result.user), 500);
  } catch (error) {
    showNotice(error.message || messages.serverError);
  }
}

async function validateRegister() {
  const user = {
    firstName: firstName.value.trim(),
    lastName: lastName.value.trim(),
    email: registerEmail.value.trim().toLowerCase(),
    phone: phoneNumber.value.trim(),
    password: registerPassword.value
  };
  const confirm = confirmPassword.value;

  if (!user.firstName || !user.lastName || !user.email || !user.phone || !user.password || !confirm) {
    showNotice(messages.registerEmpty);
    return;
  }

  if (!isValidEmail(user.email)) {
    showNotice(messages.invalidEmail);
    return;
  }

  if (!isValidPhone(user.phone)) {
    showNotice(messages.phoneWrong);
    return;
  }

  if (user.password.length < 6) {
    showNotice(messages.passwordShort);
    return;
  }

  if (user.password !== confirm) {
    showNotice(messages.passwordMismatch);
    return;
  }

  try {
    const result = await sendAuth("register", user);
    form.reset();
    showLogin();
    showNotice(result.message || "Account created successfully. Please login.", "success");
  } catch (error) {
    showNotice(error.message || messages.serverError);
  }
}

changeBtn.addEventListener("click", () => {
  if (isRegister) {
    showLogin();
  } else {
    showRegister();
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (isRegister) {
    validateRegister();
    return;
  }

  validateLogin();
});

confirmPassword.addEventListener("input", () => {
  confirmPassword.setCustomValidity("");
});

bindToggle(showRegister);

