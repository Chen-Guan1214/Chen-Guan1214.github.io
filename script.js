document.getElementById('year').textContent = new Date().getFullYear();
const button = document.querySelector('.menu-button');
const nav = document.getElementById('site-nav');
button.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  button.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', (event) => {
  if (event.target.matches('a')) {
    nav.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
  }
});
