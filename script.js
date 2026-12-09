const dropdown = document.querySelector('.dropdown');
const dropBtn = document.querySelector('.drop-btn');

dropBtn.addEventListener('click', function () {
  dropdown.classList.toggle('open');
});