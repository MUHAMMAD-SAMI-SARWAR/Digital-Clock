// script.js – 12‑hour format, theme switching

// DOM refs
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const body = document.getElementById('body');

// ----- update clock: 12h format (1–12) -----
function updateClock() {
  const now = new Date();

  // 12‑hour conversion: 0 → 12, 13→1, etc.
  let hours12 = now.getHours() % 12;
  if (hours12 === 0) hours12 = 12;

  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  // always show two digits (e.g. 09, 12)
  const hoursStr = String(hours12).padStart(2, '0');

  hoursEl.textContent = hoursStr;
  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;
}

// ----- theme switcher (works with CSS classes) -----
function setTheme(themeName) {
  // remove any existing theme class
  body.classList.remove('theme-custom', 'theme-light', 'theme-dark');
  body.classList.add(themeName);
}

// ----- start clock -----
updateClock();
setInterval(updateClock, 1000);