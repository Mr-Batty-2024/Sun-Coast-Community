// Target milestone date (update anytime as official launch windows shift)
const TARGET_DATE = new Date("2026-11-19T00:00:00Z").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const badgeEl = document.querySelector(".status-badge");

function padZero(num) {
  return String(num).padStart(2, "0");
}

function updateCountdown() {
  const now = Date.now();
  const distance = TARGET_DATE - now;

  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    if (badgeEl) {
      badgeEl.textContent = "Leonida Servers Live";
    }
    clearInterval(timerInterval);
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  daysEl.textContent = padZero(days);
  hoursEl.textContent = padZero(hours);
  minutesEl.textContent = padZero(minutes);
  secondsEl.textContent = padZero(seconds);
}

// Run immediately on load, then tick every second
updateCountdown();
const timerInterval = setInterval(updateCountdown, 1000);
