const card = document.querySelector('.card');
const chapter = document.querySelector('#chapter');
const flurries = document.querySelector('.flurries');
const door = document.querySelector('.door');
const openGift = document.querySelector('button.open-gift');
const storyControl = document.querySelector('.story-control');
const gift = document.querySelector('#gift');
const coupon = document.querySelector('.coupon');
const couponError = document.querySelector('.coupon-error');
const download = document.querySelector('.download');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const chapters = [
  chapter.textContent.trim(),
  'Na boru se pale lampice male,\nkao da su zvijezde s neba pale.',
  'Snjegović maše kraj bora u snijegu,\na kućica svijetli na malenom brijegu.',
  'Otvori vrata, poklon te čeka,\nnek\u2019 ova noć bude topla i meka.'
];
const skipLabel = storyControl.textContent;
let timers = [];
let opening = false;
let opener;

for (let index = 0; index < 500; index += 1) {
  const flake = document.createElement('span');
  flake.className = 'flake';
  flake.textContent = index % 4 === 0 ? '\u2744' : '\u2022';
  flake.style.setProperty('--left', `${Math.random() * 100}%`);
  flake.style.setProperty('--rest', `${Math.random() * 100}%`);
  flake.style.setProperty('--size', `${5 + Math.random() * 6}px`);
  flake.style.setProperty('--alpha', `${.27 + Math.random() * .88}`);
  flake.style.setProperty('--time', `${6 + Math.random() * 9}s`);
  flake.style.setProperty('--delay', `${-Math.random() * 15}s`);
  flake.style.setProperty('--drift', `${Math.random() * 120 - 60}px`);
  flurries.append(flake);
}

function showChapter(stage) {
  card.dataset.stage = stage;
  chapter.textContent = chapters[stage];
  chapter.classList.remove('turn');
  if (!reducedMotion.matches) {
    void chapter.offsetWidth;
    chapter.classList.add('turn');
  }
  const ready = stage === chapters.length - 1;
  door.disabled = !ready;
  openGift.hidden = !ready;
  storyControl.textContent = ready ? 'Pogledaj priču ponovno' : skipLabel;
  storyControl.hidden = ready && reducedMotion.matches;
}

function finishStory() {
  timers.forEach(timer => clearTimeout(timer));
  timers = [];
  showChapter(chapters.length - 1);
}

function startStory() {
  if (reducedMotion.matches) {
    finishStory();
    return;
  }
  showChapter(0);
  timers = [
    setTimeout(() => showChapter(1), 3500),
    setTimeout(() => showChapter(2), 7000),
    setTimeout(finishStory, 10500)
  ];
}

function revealGift(event) {
  if (opening || gift.open) return;
  opening = true;
  opener = event.currentTarget;
  door.classList.add('is-open');
  storyControl.disabled = true;
  if (!coupon.hasAttribute('src')) coupon.src = 'bon.png';

  setTimeout(() => {
    gift.showModal();
    opening = false;
  }, reducedMotion.matches ? 0 : 490);
}

coupon.addEventListener('error', () => {
  coupon.hidden = true;
  download.hidden = true;
  couponError.hidden = false;
});

gift.addEventListener('close', () => {
  door.classList.remove('is-open');
  storyControl.disabled = false;
  opener.focus();
});

door.addEventListener('click', revealGift);
openGift.addEventListener('click', revealGift);
storyControl.addEventListener('click', () => {
  if (door.disabled) {
    finishStory();
    openGift.focus();
  } else {
    startStory();
  }
});
reducedMotion.addEventListener('change', event => {
  if (event.matches && door.disabled) finishStory();
  else if (!door.disabled) storyControl.hidden = event.matches;
});

startStory();
