// Dropdown menu: open and close it with the Menu button
const dropdown = document.querySelector('.dropdown');
const dropBtn = document.querySelector('.drop-btn');

if (dropBtn) {
  dropBtn.addEventListener('click', function () {
    dropdown.classList.toggle('open');
  });
}

// Registration form (demo): show a message instead of sending the data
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