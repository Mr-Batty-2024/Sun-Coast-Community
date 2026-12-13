const TARGET_DATE = new Date("2027-05-19T00:00:00Z").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const badgeEl = document.querySelector(".status-badge");

function padZero(num) {
  return String(num).padStart(2, "0");
}

function updateCountdown() {
  const distance = TARGET_DATE - Date.now();
  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    if (badgeEl) badgeEl.textContent = "Leonida Servers Live";
    clearInterval(timerInterval);
    return;
  }

  daysEl.textContent = padZero(Math.floor(distance / (1000 * 60 * 60 * 24)));
  hoursEl.textContent = padZero(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
  minutesEl.textContent = padZero(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)));
  secondsEl.textContent = padZero(Math.floor((distance % (1000 * 60)) / 1000));
}

updateCountdown();
const timerInterval = setInterval(updateCountdown, 1000);

const DEFAULT_SQUADS = [
  { title: "Pacific & Vice Vault Crew", mode: "Heists & Masterminds", platform: "PS5", mic: "Required", slots: "2/4" },
  { title: "Ocean Drive Midnight Cruise", mode: "Car Culture & Meets", platform: "PS5", mic: "Optional", slots: "6/16" },
  { title: "Leonida Nightclub & Cargo Grind", mode: "Grinding & Business", platform: "Xbox Series X|S", mic: "Optional", slots: "3/4" }
];

let squads = JSON.parse(localStorage.getItem("suncoast_squads")) || DEFAULT_SQUADS;
let activeFilter = "ALL";

const lfgGrid = document.getElementById("lfg-grid");
const lfgForm = document.getElementById("lfg-form");
const toggleFormBtn = document.getElementById("toggle-form-btn");
const resetSquadsBtn = document.getElementById("reset-squads-btn");
const filterBtns = document.querySelectorAll(".filter-btn");

function saveSquads() {
  localStorage.setItem("suncoast_squads", JSON.stringify(squads));
}

function renderSquads() {
  const filtered = squads
    .map((squad, idx) => ({ ...squad, _idx: idx }))
    .filter((squad) => activeFilter === "ALL" || squad.platform === activeFilter || squad.mode === activeFilter);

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
          <div class="card-footer">
            <span class="slot-status">Open Slot (${squad.slots})</span>
            <button class="delete-btn del-squad-btn" data-index="${squad._idx}">Delete</button>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll(".del-squad-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      squads.splice(Number(btn.dataset.index), 1);
      saveSquads();
      renderSquads();
    });
  });
}

toggleFormBtn.addEventListener("click", () => {
  lfgForm.classList.toggle("hidden");
  toggleFormBtn.textContent = lfgForm.classList.contains("hidden") ? "+ Post a Squad" : "Close Form";
});

resetSquadsBtn.addEventListener("click", () => {
  squads = DEFAULT_SQUADS.map((s) => ({ ...s }));
  saveSquads();
  renderSquads();
});

lfgForm.addEventListener("submit", (e) => {
  e.preventDefault();
  squads.unshift({
    title: document.getElementById("squad-title").value.trim(),
    mode: document.getElementById("squad-mode").value,
    platform: document.getElementById("squad-platform").value,
    mic: document.getElementById("squad-mic").value,
    slots: document.getElementById("squad-slots").value.trim()
  });
  saveSquads();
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

const DEFAULT_ROSTER = [
  { tag: "Mr-Batty-2024", role: "Crew Founder", platform: "PS5", status: "Online" },
  { tag: "ViceValkyrie", role: "Heist Leader", platform: "PS5", status: "In Lobby" },
  { tag: "GatorDrift99", role: "Wheelman & Racer", platform: "Xbox Series X|S", status: "Standby" }
];

let roster = JSON.parse(localStorage.getItem("suncoast_roster")) || DEFAULT_ROSTER;

const rosterGrid = document.getElementById("roster-grid");
const rosterForm = document.getElementById("roster-form");
const toggleRosterBtn = document.getElementById("toggle-roster-btn");
const resetRosterBtn = document.getElementById("reset-roster-btn");

function saveRoster() {
  localStorage.setItem("suncoast_roster", JSON.stringify(roster));
}

function renderRoster() {
  if (roster.length === 0) {
    rosterGrid.innerHTML = `<p style="color: var(--text-muted);">No members on the roster yet. Click "+ Join Roster" to add your handle!</p>`;
    return;
  }

  rosterGrid.innerHTML = roster
    .map((member, idx) => {
      const tagClass = member.role.includes("Founder")
        ? "tag-amber"
        : member.role.includes("Heist")
        ? "tag-heist"
        : "tag-cars";
      const statusClass = member.status === "Online"
        ? "status-online"
        : member.status === "In Lobby"
        ? "status-lobby"
        : "";
      return `
        <article class="glass-card">
          <span class="tag ${tagClass}">${member.role}</span>
          <h3>${member.tag}</h3>
          <p>Platform: ${member.platform}</p>
          <div class="card-footer">
            <span class="slot-status ${statusClass}">● ${member.status}</span>
            <button class="delete-btn del-roster-btn" data-index="${idx}">Remove</button>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll(".del-roster-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      roster.splice(Number(btn.dataset.index), 1);
      saveRoster();
      renderRoster();
    });
  });
}

toggleRosterBtn.addEventListener("click", () => {
  rosterForm.classList.toggle("hidden");
  toggleRosterBtn.textContent = rosterForm.classList.contains("hidden") ? "+ Join Roster" : "Close Form";
});

resetRosterBtn.addEventListener("click", () => {
  roster = DEFAULT_ROSTER.map((m) => ({ ...m }));
  saveRoster();
  renderRoster();
});

rosterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  roster.unshift({
    tag: document.getElementById("member-tag").value.trim(),
    role: document.getElementById("member-role").value,
    platform: document.getElementById("member-platform").value,
    status: document.getElementById("member-status").value
  });
  saveRoster();
  rosterForm.reset();
  rosterForm.classList.add("hidden");
  toggleRosterBtn.textContent = "+ Join Roster";
  renderRoster();
});

renderRoster();

const DEFAULT_PINS = [
  { title: "Chrome Grotti Carbonizzare Spawn", category: "Rare Exotics", district: "Starfish Island Causeway", time: "23:00 - 03:00", votes: 18 },
  { title: "Swamp Airboat & Hovercraft Drop", category: "Aircraft & Helipads", district: "Grassrivers North Pier", time: "24/7", votes: 12 },
  { title: "Vice Port Midnight Arms Cache", category: "Weapon & Cargo Caches", district: "Viceport Docks Gate 4", time: "01:00 - 04:00", votes: 24 }
];

let pins = JSON.parse(localStorage.getItem("suncoast_pins")) || DEFAULT_PINS;
let activePinFilter = "ALL";

const pinGrid = document.getElementById("pin-grid");
const pinForm = document.getElementById("pin-form");
const togglePinBtn = document.getElementById("toggle-pin-btn");
const resetPinsBtn = document.getElementById("reset-pins-btn");
const pinFilterBtns = document.querySelectorAll(".pin-filter-btn");

function savePins() {
  localStorage.setItem("suncoast_pins", JSON.stringify(pins));
}

function renderPins() {
  const filtered = pins
    .map((pin, idx) => ({ ...pin, _idx: idx }))
    .filter((pin) => activePinFilter === "ALL" || pin.category === activePinFilter);

  if (filtered.length === 0) {
    pinGrid.innerHTML = `<p style="color: var(--text-muted);">No intel pins logged in this category yet. Click "+ Drop Spawn Pin" to add one!</p>`;
    return;
  }

  pinGrid.innerHTML = filtered
    .map((pin) => {
      const tagClass = pin.category.includes("Exotics")
        ? "tag-heist"
        : pin.category.includes("Caches")
        ? "tag-amber"
        : "tag-cars";
      return `
        <article class="glass-card">
          <span class="tag ${tagClass}">${pin.category}</span>
          <h3>${pin.title}</h3>
          <p>Sector: ${pin.district} | Window: ${pin.time}</p>
          <div class="card-footer">
            <span class="slot-status">Verified Intel</span>
            <div class="btn-group">
              <button class="upvote-btn" data-index="${pin._idx}">▲ Verify (${pin.votes})</button>
              <button class="delete-btn del-pin-btn" data-index="${pin._idx}">Delete</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll(".upvote-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      pins[Number(btn.dataset.index)].votes += 1;
      savePins();
      renderPins();
    });
  });

  document.querySelectorAll(".del-pin-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      pins.splice(Number(btn.dataset.index), 1);
      savePins();
      renderPins();
    });
  });
}

togglePinBtn.addEventListener("click", () => {
  pinForm.classList.toggle("hidden");
  togglePinBtn.textContent = pinForm.classList.contains("hidden") ? "+ Drop Spawn Pin" : "Close Form";
});

resetPinsBtn.addEventListener("click", () => {
  pins = DEFAULT_PINS.map((p) => ({ ...p }));
  savePins();
  renderPins();
});

pinForm.addEventListener("submit", (e) => {
  e.preventDefault();
  pins.unshift({
    title: document.getElementById("pin-title").value.trim(),
    category: document.getElementById("pin-category").value,
    district: document.getElementById("pin-district").value.trim(),
    time: document.getElementById("pin-time").value.trim() || "24/7",
    votes: 1
  });
  savePins();
  pinForm.reset();
  pinForm.classList.add("hidden");
  togglePinBtn.textContent = "+ Drop Spawn Pin";
  renderPins();
});

pinFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    pinFilterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activePinFilter = btn.dataset.pinFilter;
    renderPins();
  });
});

renderPins();

function bindCopyButton(buttonEl, textToCopy, defaultLabel, copiedLabel) {
  if (!buttonEl) return;
  buttonEl.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      buttonEl.textContent = copiedLabel;
      buttonEl.classList.add("copied");
      setTimeout(() => {
        buttonEl.textContent = defaultLabel;
        buttonEl.classList.remove("copied");
      }, 2000);
    } catch {
      buttonEl.textContent = textToCopy;
    }
  });
}

bindCopyButton(
  document.getElementById("copy-promo-btn"),
  "SUNCOAST",
  "Copy Code: SUNCOAST",
  "Copied SUNCOAST!"
);

bindCopyButton(
  document.getElementById("share-site-btn"),
  window.location.origin + window.location.pathname,
  "Share Hub Link",
  "Hub Link Copied!"
);
