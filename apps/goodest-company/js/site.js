const dialog = document.getElementById('preview-dialog');
const dialogBody = document.getElementById('dialog-body');
const dialogClose = () => dialog.close();
const content = {
  profile: ['Add your good dog', 'This is a profile preview, not a submission form. In a future release, dog owners could add a name, photos, breed information and their own stories. Uploads, accounts and storage are not enabled.'],
  login: ['Accounts are coming later', 'Sign-in is a future feature. This local demo has no authentication, registrations or saved profiles.'],
  story: ['Meet the Goodest Explorers', 'Editorial demo only: this shows how a featured community story could open in a later release. No real dog’s adventure or owner testimony is being presented as fact.'],
  society: ['The Slobber Society', 'Future membership concept. This preview does not accept payments, create subscriptions, or enroll members.']
};
function showPreview(title, message) {
  dialogBody.replaceChildren();
  const heading = document.createElement('h2'); heading.id = 'dialog-title'; heading.textContent = title;
  const paragraph = document.createElement('p'); paragraph.textContent = message;
  dialogBody.append(heading, paragraph);
  if (!dialog.open) dialog.showModal();
}
document.querySelectorAll('[data-dialog]').forEach(el => el.addEventListener('click', e => {
  e.preventDefault();
  const [title, message] = content[el.dataset.dialog];
  showPreview(title, message);
}));
document.querySelectorAll('[data-dog]').forEach(el => el.addEventListener('click', () => {
  showPreview(`${el.dataset.dog} · Demo dog`, 'This is an illustrative sample profile, not an actual community member. A future dog page could include owner-submitted images, a biography and approved stories.');
}));
document.querySelector('.dialog-close').addEventListener('click', dialogClose);
document.querySelector('.dialog-dismiss').addEventListener('click', dialogClose);
dialog.addEventListener('click', e => { if (e.target === dialog) dialogClose(); });
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
menu.addEventListener('click', () => {
  const open = !nav.classList.contains('is-open'); nav.classList.toggle('is-open', open);
  menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
nav.querySelectorAll('a').forEach(el => el.addEventListener('click', () => {
  nav.classList.remove('is-open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label','Open menu');
}));
const searchToggle = document.querySelector('.search-toggle');
const searchPanel = document.getElementById('site-search');
const searchInput = document.getElementById('demo-search');
const searchFeedback = document.getElementById('search-feedback');
const dogCards = [...document.querySelectorAll('.mini-dog')];
searchToggle.addEventListener('click', () => {
  searchPanel.hidden = !searchPanel.hidden;
  searchToggle.setAttribute('aria-expanded', String(!searchPanel.hidden));
  if (!searchPanel.hidden) searchInput.focus();
});
searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase(); let found = 0;
  dogCards.forEach(card => {const hit = card.dataset.name.includes(q); card.hidden = !hit; if(hit) found++; });
  searchFeedback.textContent = q ? `${found} demo dog${found === 1 ? '' : 's'} found.` : 'Showing all three demo profiles.';
  if(q) document.getElementById('featured').scrollIntoView({behavior:'smooth',block:'nearest'});
});
