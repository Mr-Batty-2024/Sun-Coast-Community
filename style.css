// Set OFFICIAL_RELEASE_DATE to an ISO string (e.g. "2026-11-19T00:00:00Z") once announced
const OFFICIAL_RELEASE_DATE = null;

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const badgeEl = document.querySelector(".status-badge");

function padZero(num) {
  return String(num).padStart(2, "0");
}

function setUnannouncedClock() {
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;
  daysEl.textContent = "--";
  hoursEl.textContent = "--";
  minutesEl.textContent = "--";
  secondsEl.textContent = "--";
  if (badgeEl) badgeEl.textContent = "Awaiting Official Launch Date";
}

let timerInterval = null;

function updateCountdown() {
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  if (!OFFICIAL_RELEASE_DATE) {
    setUnannouncedClock();
    return;
  }

  const targetTime = new Date(OFFICIAL_RELEASE_DATE).getTime();
  const distance = targetTime - Date.now();

  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    if (badgeEl) badgeEl.textContent = "Leonida Servers Live";
    if (timerInterval) clearInterval(timerInterval);
    return;
  }

  if (badgeEl) badgeEl.textContent = "Official Launch Countdown";
  daysEl.textContent = padZero(Math.floor(distance / (1000 * 60 * 60 * 24)));
  hoursEl.textContent = padZero(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
  minutesEl.textContent = padZero(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)));
  secondsEl.textContent = padZero(Math.floor((distance % (1000 * 60)) / 1000));
}

updateCountdown();
if (OFFICIAL_RELEASE_DATE && daysEl) {
  timerInterval = setInterval(updateCountdown, 1000);
}

const DEFAULT_ANNOUNCEMENTS = [
  {
    title: "Multi-Page Hub Online",
    category: "Hub Update",
    body: "Squad Finder, Crew Roster, and Leonida Intel now have dedicated subpages with localStorage persistence."
  },
  {
    title: "Unannounced Launch Watch",
    category: "Crew Dispatch",
    body: "The Leonida Launch Clock stays on standby (--) until an official release date is locked in."
  },
  {
    title: "Midnight Cruise & Recon Prep",
    category: "Event Alert",
    body: "Drop your handle on the Crew Roster and log verified spawn windows on the Intel board ahead of session nights."
  }
];

let announcements = JSON.parse(localStorage.getItem("suncoast_announcements")) || DEFAULT_ANNOUNCEMENTS;

const announcementsGrid = document.getElementById("announcements-grid");
const announcementForm = document.getElementById("announcement-form");
const toggleAnnouncementBtn = document.getElementById("toggle-announcement-btn");
const resetAnnouncementsBtn = document.getElementById("reset-announcements-btn");

function saveAnnouncements() {
  localStorage.setItem("suncoast_announcements", JSON.stringify(announcements));
}

function renderAnnouncements() {
  if (!announcementsGrid) return;

  if (announcements.length === 0) {
    announcementsGrid.innerHTML = `<p style="color: var(--text-muted);">No announcements posted right now. Click "+ Post Update" to add one!</p>`;
    return;
  }

  announcementsGrid.innerHTML = announcements
    .map((item, idx) => {
      const tagClass = item.category.includes("Event")
        ? "tag-heist"
        : item.category.includes("Dispatch")
        ? "tag-amber"
        : "tag-cars";
      return `
        <article class="glass-card">
          <span class="tag ${tagClass}">${item.category}</span>
          <h3>${item.title}</h3>
          <p>${item.body}</p>
          <div class="card-footer">
            <span class="slot-status">Crew Bulletin</span>
            <button class="delete-btn del-announcement-btn" data-index="${idx}">Delete</button>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll(".del-announcement-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      announcements.splice(Number(btn.dataset.index), 1);
      saveAnnouncements();
      renderAnnouncements();
    });
  });
}

if (toggleAnnouncementBtn && announcementForm) {
  toggleAnnouncementBtn.addEventListener("click", () => {
    announcementForm.classList.toggle("hidden");
    toggleAnnouncementBtn.textContent = announcementForm.classList.contains("hidden") ? "+ Post Update" : "Close Form";
  });
}

if (resetAnnouncementsBtn) {
  resetAnnouncementsBtn.addEventListener("click", () => {
    announcements = DEFAULT_ANNOUNCEMENTS.map((a) => ({ ...a }));
    saveAnnouncements();
    renderAnnouncements();
  });
}

if (announcementForm) {
  announcementForm.addEventListener("submit", (e) => {
    e.preventDefault();
    announcements.unshift({
      title: document.getElementById("announcement-title").value.trim(),
      category: document.getElementById("announcement-category").value,
      body: document.getElementById("announcement-body").value.trim()
    });
    saveAnnouncements();
    announcementForm.reset();
    announcementForm.classList.add("hidden");
    if (toggleAnnouncementBtn) toggleAnnouncementBtn.textContent = "+ Post Update";
    renderAnnouncements();
  });
}

renderAnnouncements();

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
let joinedSquads = JSON.parse(localStorage.getItem("suncoast_joined_squads")) || [];
let activeFilter = "ALL";
let squadQuery = "";
let squadSort = "newest";

const lfgGrid = document.getElementById("lfg-grid");
const lfgForm = document.getElementById("lfg-form");
const toggleFormBtn = document.getElementById("toggle-form-btn");
const resetSquadsBtn = document.getElementById("reset-squads-btn");
const squadSearchInput = document.getElementById("squad-search");
const squadSortSelect = document.getElementById("squad-sort");
const filterBtns = document.querySelectorAll(".filter-btn");

function saveSquads() {
  localStorage.setItem("suncoast_squads", JSON.stringify(squads));
}

function saveJoinedSquads() {
  localStorage.setItem("suncoast_joined_squads", JSON.stringify(joinedSquads));
}

function getSquadKey(squad) {
  return `${squad.title}__${squad.platform}__${squad.mode}`;
}

function hasJoinedSquad(squad) {
  return joinedSquads.includes(getSquadKey(squad));
}

function parseSlots(slotsStr) {
  const match = String(slotsStr || "").trim().match(/^(\d+)\s*\/\s*(\d+)$/);
  if (!match) return null;
  return {
    current: Number(match[1]),
    max: Number(match[2])
  };
}

function renderSquads() {
  if (!lfgGrid) return;

  let filtered = squads
    .map((squad, idx) => ({ ...squad, _idx: idx }))
    .filter((squad) => {
      return (
        activeFilter === "ALL" ||
        squad.platform === activeFilter ||
        squad.mode === activeFilter
      );
    })
    .filter((squad) => {
      if (!squadQuery) return true;
      const haystack = `${squad.title} ${squad.mode} ${squad.platform} ${squad.mic}`.toLowerCase();
      return haystack.includes(squadQuery);
    });

  if (squadSort === "az") {
    filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
  }

  if (filtered.length === 0) {
    lfgGrid.innerHTML = `<p style="color: var(--text-muted);">No active squads match your search or filter. Click "+ Post a Squad" to start one!</p>`;
    return;
  }

  lfgGrid.innerHTML = filtered
    .map((squad) => {
      const tagClass = squad.mode.includes("Heist") ? "tag-heist" : "tag-cars";
      const parsed = parseSlots(squad.slots);
      const isJoinable = Boolean(parsed && parsed.max > 0);
      const isFull = isJoinable ? parsed.current >= parsed.max : false;
      const alreadyJoined = isJoinable && hasJoinedSquad(squad);
      const isJoinDisabled = !isJoinable || isFull || alreadyJoined;

      const statusLabel = !isJoinable
        ? `Slots: ${squad.slots}`
        : isFull
        ? `Squad Full (${squad.slots})`
        : alreadyJoined
        ? `Joined (${squad.slots})`
        : `Open Slot (${squad.slots})`;
      const statusClass = isFull ? "slot-status slot-full" : "slot-status";
      const buttonLabel = isFull ? "Full" : alreadyJoined ? "Joined" : "+ Join";
      const buttonClass = alreadyJoined && !isFull ? "join-btn joined-btn" : "join-btn";
      const unjoinBtnHtml = alreadyJoined
        ? `<button class="unjoin-btn" data-index="${squad._idx}">Unjoin</button>`
        : "";

      return `
        <article class="glass-card">
          <span class="tag ${tagClass}">${squad.mode}</span>
          <h3>${squad.title}</h3>
          <p>Platform: ${squad.platform} | Mic: ${squad.mic}</p>
          <div class="card-footer">
            <span class="${statusClass}">${statusLabel}</span>
            <div class="btn-group">
              <button class="${buttonClass}" data-index="${squad._idx}" ${isJoinDisabled ? "disabled" : ""}>
                ${buttonLabel}
              </button>
              ${unjoinBtnHtml}
              <button class="delete-btn del-squad-btn" data-index="${squad._idx}">Delete</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll(".join-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      const targetSquad = squads[idx];
      if (!targetSquad) return;

      const squadKey = getSquadKey(targetSquad);
      if (joinedSquads.includes(squadKey)) return;

      const parsed = parseSlots(targetSquad.slots);
      if (!parsed || parsed.max <= 0 || parsed.current >= parsed.max) return;

      targetSquad.slots = `${parsed.current + 1}/${parsed.max}`;
      joinedSquads.push(squadKey);
      saveSquads();
      saveJoinedSquads();
      renderSquads();
    });
  });

  document.querySelectorAll(".unjoin-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      const targetSquad = squads[idx];
      if (!targetSquad) return;

      const squadKey = getSquadKey(targetSquad);
      joinedSquads = joinedSquads.filter((k) => k !== squadKey);

      const parsed = parseSlots(targetSquad.slots);
      if (parsed && parsed.current > 0) {
        targetSquad.slots = `${parsed.current - 1}/${parsed.max}`;
      }

      saveSquads();
      saveJoinedSquads();
      renderSquads();
    });
  });

  document.querySelectorAll(".del-squad-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      const removedSquad = squads[idx];
      if (removedSquad) {
        const removedKey = getSquadKey(removedSquad);
        joinedSquads = joinedSquads.filter((k) => k !== removedKey);
        saveJoinedSquads();
      }
      squads.splice(idx, 1);
      saveSquads();
      renderSquads();
    });
  });
}

if (toggleFormBtn && lfgForm) {
  toggleFormBtn.addEventListener("click", () => {
    lfgForm.classList.toggle("hidden");
    toggleFormBtn.textContent = lfgForm.classList.contains("hidden") ? "+ Post a Squad" : "Close Form";
  });
}

if (resetSquadsBtn) {
  resetSquadsBtn.addEventListener("click", () => {
    squads = DEFAULT_SQUADS.map((s) => ({ ...s }));
    joinedSquads = [];
    squadQuery = "";
    if (squadSearchInput) squadSearchInput.value = "";
    saveSquads();
    saveJoinedSquads();
    renderSquads();
  });
}

if (squadSearchInput) {
  squadSearchInput.addEventListener("input", () => {
    squadQuery = squadSearchInput.value.trim().toLowerCase();
    renderSquads();
  });
}

if (squadSortSelect) {
  squadSortSelect.addEventListener("change", () => {
    squadSort = squadSortSelect.value;
    renderSquads();
  });
}

if (lfgForm) {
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
    if (toggleFormBtn) toggleFormBtn.textContent = "+ Post a Squad";
    renderSquads();
  });
}

if (filterBtns.length > 0) {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderSquads();
    });
  });
}

renderSquads();

const DEFAULT_ROSTER = [
  {
    tag: "Mr-Batty-2024",
    role: "Crew Founder",
    platform: "PS5",
    status: "Online"
  },
  {
    tag: "ViceValkyrie",
    role: "Heist Leader",
    platform: "PS5",
    status: "In Lobby"
  },
  {
    tag: "GatorDrift99",
    role: "Wheelman & Racer",
    platform: "Xbox Series X|S",
    status: "Standby"
  }
];

const ROSTER_STATUS_CYCLE = ["Online", "In Lobby", "Standby"];

let roster = JSON.parse(localStorage.getItem("suncoast_roster")) || DEFAULT_ROSTER;

const rosterGrid = document.getElementById("roster-grid");
const rosterForm = document.getElementById("roster-form");
const toggleRosterBtn = document.getElementById("toggle-roster-btn");
const resetRosterBtn = document.getElementById("reset-roster-btn");

function saveRoster() {
  localStorage.setItem("suncoast_roster", JSON.stringify(roster));
}

function renderRoster() {
  if (!rosterGrid) return;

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
            <button
              type="button"
              class="slot-status status-toggle-btn ${statusClass}"
              data-index="${idx}"
              title="Click to cycle status"
            >● ${member.status}</button>
            <button class="delete-btn del-roster-btn" data-index="${idx}">Remove</button>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll(".status-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      const member = roster[idx];
      if (!member) return;
      const currentIdx = ROSTER_STATUS_CYCLE.indexOf(member.status);
      const nextStatus = ROSTER_STATUS_CYCLE[(currentIdx + 1) % ROSTER_STATUS_CYCLE.length];
      member.status = nextStatus;
      saveRoster();
      renderRoster();
    });
  });

  document.querySelectorAll(".del-roster-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      roster.splice(Number(btn.dataset.index), 1);
      saveRoster();
      renderRoster();
    });
  });
}

if (toggleRosterBtn && rosterForm) {
  toggleRosterBtn.addEventListener("click", () => {
    rosterForm.classList.toggle("hidden");
    toggleRosterBtn.textContent = rosterForm.classList.contains("hidden") ? "+ Join Roster" : "Close Form";
  });
}

if (resetRosterBtn) {
  resetRosterBtn.addEventListener("click", () => {
    roster = DEFAULT_ROSTER.map((m) => ({ ...m }));
    saveRoster();
    renderRoster();
  });
}

if (rosterForm) {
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
    if (toggleRosterBtn) toggleRosterBtn.textContent = "+ Join Roster";
    renderRoster();
  });
}

renderRoster();

const DEFAULT_PINS = [
  {
    title: "Chrome Grotti Carbonizzare Spawn",
    category: "Rare Exotics",
    district: "Starfish Island Causeway",
    time: "23:00 - 03:00",
    votes: 18
  },
  {
    title: "Swamp Airboat & Hovercraft Drop",
    category: "Aircraft & Helipads",
    district: "Grassrivers North Pier",
    time: "24/7",
    votes: 12
  },
  {
    title: "Vice Port Midnight Arms Cache",
    category: "Weapon & Cargo Caches",
    district: "Viceport Docks Gate 4",
    time: "01:00 - 04:00",
    votes: 24
  }
];

let pins = JSON.parse(localStorage.getItem("suncoast_pins")) || DEFAULT_PINS;
let activePinFilter = "ALL";
let pinQuery = "";
let pinSort = "newest";

const pinGrid = document.getElementById("pin-grid");
const pinForm = document.getElementById("pin-form");
const togglePinBtn = document.getElementById("toggle-pin-btn");
const resetPinsBtn = document.getElementById("reset-pins-btn");
const pinSearchInput = document.getElementById("pin-search");
const pinSortSelect = document.getElementById("pin-sort");
const pinFilterBtns = document.querySelectorAll(".pin-filter-btn");

function savePins() {
  localStorage.setItem("suncoast_pins", JSON.stringify(pins));
}

function renderPins() {
  if (!pinGrid) return;

  let filtered = pins
    .map((pin, idx) => ({ ...pin, _idx: idx }))
    .filter((pin) => activePinFilter === "ALL" || pin.category === activePinFilter)
    .filter((pin) => {
      if (!pinQuery) return true;
      const haystack = `${pin.title} ${pin.category} ${pin.district} ${pin.time}`.toLowerCase();
      return haystack.includes(pinQuery);
    });

  if (pinSort === "votes") {
    filtered = [...filtered].sort((a, b) => b.votes - a.votes);
  }

  if (filtered.length === 0) {
    pinGrid.innerHTML = `<p style="color: var(--text-muted);">No intel pins match your search or category. Click "+ Drop Spawn Pin" to add one!</p>`;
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

if (togglePinBtn && pinForm) {
  togglePinBtn.addEventListener("click", () => {
    pinForm.classList.toggle("hidden");
    togglePinBtn.textContent = pinForm.classList.contains("hidden") ? "+ Drop Spawn Pin" : "Close Form";
  });
}

if (resetPinsBtn) {
  resetPinsBtn.addEventListener("click", () => {
    pins = DEFAULT_PINS.map((p) => ({ ...p }));
    pinQuery = "";
    if (pinSearchInput) pinSearchInput.value = "";
    savePins();
    renderPins();
  });
}

if (pinSearchInput) {
  pinSearchInput.addEventListener("input", () => {
    pinQuery = pinSearchInput.value.trim().toLowerCase();
    renderPins();
  });
}

if (pinSortSelect) {
  pinSortSelect.addEventListener("change", () => {
    pinSort = pinSortSelect.value;
    renderPins();
  });
}

if (pinForm) {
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
    if (togglePinBtn) togglePinBtn.textContent = "+ Drop Spawn Pin";
    renderPins();
  });
}

if (pinFilterBtns.length > 0) {
  pinFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      pinFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activePinFilter = btn.dataset.pinFilter;
      renderPins();
    });
  });
}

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
