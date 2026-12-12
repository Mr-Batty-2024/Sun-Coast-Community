// --- Phase 1: Countdown Engine ---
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

updateCountdown();
const timerInterval = setInterval(updateCountdown, 1000);

// --- Phase 2: Squad-Finder & LFG Hub ---
const DEFAULT_SQUADS = [
  {
    title: "Pacific & Vice Vault Crew",
    mode: "Heists & Masterminds",
    platform: "PS5",
    mic: "Required",
    slots: "2/4"
  },
  {
    title: "Ocean Drive Midnight Cruise",
    mode: "Car Culture & Meets",
    platform: "PS5",
    mic: "Optional",
    slots: "6/16"
  },
  {
    title: "Leonida Nightclub & Cargo Grind",
    mode: "Grinding & Business",
    platform: "Xbox Series X|S",
    mic: "Optional",
    slots: "3/4"
  }
];

let squads = JSON.parse(localStorage.getItem("suncoast_squads")) || DEFAULT_SQUADS;
let activeFilter = "ALL";

const lfgGrid = document.getElementById("lfg-grid");
const lfgForm = document.getElementById("lfg-form");
const toggleFormBtn = document.getElementById("toggle-form-btn");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderSquads() {
  const filtered = squads.filter((squad) => {
    if (activeFilter === "ALL") return true;
    return squad.platform === activeFilter || squad.mode === activeFilter;
  });

  if (filtered.length === 0) {
    lfgGrid.innerHTML = `<p style="color: var(--text-muted);">No active squads match this filter yet. Click "+ Post a Squad" to start one!</p>`;
    return;
  }

  lfgGrid.innerHTML = filtered
    .map((squad) => {
      const tagClass = squad.mode.includes("Heist") ? "tag-heist" : "tag-cars";
      return `
        <article class="glass-card">
          <span class="tag ${tagClass}">${squad.mode}</span>
          <h3>${squad.title}</h3>
          <p>Platform: ${squad.platform} | Mic: ${squad.mic}</p>
          <span class="slot-status">Open Slot (${squad.slots})</span>
        </article>
      `;
    })
    .join("");
}

toggleFormBtn.addEventListener("click", () => {
  lfgForm.classList.toggle("hidden");
  toggleFormBtn.textContent = lfgForm.classList.contains("hidden") ? "+ Post a Squad" : "Close Form";
});

lfgForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newSquad = {
    title: document.getElementById("squad-title").value.trim(),
    mode: document.getElementById("squad-mode").value,
    platform: document.getElementById("squad-platform").value,
    mic: document.getElementById("squad-mic").value,
    slots: document.getElementById("squad-slots").value.trim()
  };

  squads.unshift(newSquad);
  localStorage.setItem("suncoast_squads", JSON.stringify(squads));
  lfgForm.reset();
  lfgForm.classList.add("hidden");
  toggleFormBtn.textContent = "+ Post a Squad";
  renderSquads();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderSquads();
  });
});

renderSquads();
