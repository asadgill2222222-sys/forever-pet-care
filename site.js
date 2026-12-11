const toggle = document.querySelector('.toggle');
const menu = document.querySelector('#menu');
const close = menu.querySelector('.dismiss');
toggle.addEventListener('click', () => {
  menu.showModal();
  toggle.setAttribute('aria-expanded', 'true');
  close.focus();
});
menu.addEventListener('close', () => {
  toggle.setAttribute('aria-expanded', 'false');
  toggle.focus();
});
close.addEventListener('click', () => menu.close());
menu.addEventListener('click', event => {
  if (event.target === menu && event.clientX < menu.getBoundingClientRect().left) menu.close();
});
menu.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const last = menu.querySelector('nav a:last-child');
  if (event.shiftKey && document.activeElement === close) {
    event.preventDefault(); last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault(); close.focus();
  }
});
const floating = document.querySelector('.float');
const hero = document.querySelector('.hero');
const closing = document.querySelector('.closing .primary');
function syncContact() {
  const show = hero.getBoundingClientRect().bottom <= 0 && closing.getBoundingClientRect().top >= innerHeight;
  floating.hidden = !show;
  floating.inert = !show;
}
const observer = new IntersectionObserver(syncContact);
observer.observe(hero);
observer.observe(closing);
syncContact();
