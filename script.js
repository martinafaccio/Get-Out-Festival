const dropdown = document.querySelector('.dropdown');
const dropBtn = document.querySelector('.drop-btn');

if (dropBtn) {
  dropBtn.addEventListener('click', function () {
    dropdown.classList.toggle('open');
  });
}

const form = document.querySelector('#registration-form');
const message = document.querySelector('#form-message');

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    message.textContent = 'Thank you! This is a demo form: your data has not been saved.';
    message.hidden = false;
    form.reset();
  });
}

function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = name + "=" + encodeURIComponent(value) + "; expires=" + date.toUTCString() + "; path=/";
}

function getCookie(name) {
  const nameEQ = name + "=";
  const parts = document.cookie.split(";");
  for (let i = 0; i < parts.length; i++) {
    let c = parts[i];
    while (c.charAt(0) === " ") {
      c = c.substring(1);
    }
    if (c.indexOf(nameEQ) === 0) {
      return decodeURIComponent(c.substring(nameEQ.length));
    }
  }
  return null;
}

function saveUserName() {
  const input = document.getElementById("userNameInput");
  if (!input) return;

  const name = input.value.trim();
  if (!name) return;

  setCookie("username", name, 365);
  checkUserCookie();
}

function checkUserCookie() {
  const askBox = document.getElementById("askNameBox");
  const welcomeBox = document.getElementById("welcomeBackBox");
  const welcomeText = document.getElementById("welcomeBackText");
  if (!askBox || !welcomeBox || !welcomeText) return;

  const savedName = getCookie("username");

  if (savedName) {
    askBox.classList.add("hidden");
    welcomeText.textContent = "Ciao " + savedName + ", welcome back!";
    welcomeBox.classList.remove("hidden");
  } else {
    askBox.classList.remove("hidden");
    welcomeBox.classList.add("hidden");
  }
}

window.addEventListener("DOMContentLoaded", checkUserCookie);

