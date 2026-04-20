/* ==========================================================================
   Al-Habib Islamic Centre — main.js
   - Mobile nav toggle
   - Active nav link highlighting
   - Prayer times loader (data/prayer-times.json)
   - Events loader (data/events.json)
   - Footer year
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- Helpers ---------- */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const PRAYERS = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha", "Jumu'ah"];

  function pad(n) { return String(n).padStart(2, "0"); }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function parseTimeToToday(hhmm) {
    if (!hhmm) return null;
    const [h, m] = hhmm.split(":").map(Number);
    const d = new Date();
    d.setHours(h, m, 0, 0);
    return d;
  }

  function fmtTime12(hhmm) {
    if (!hhmm) return "—";
    const [h, m] = hhmm.split(":").map(Number);
    const h12 = ((h + 11) % 12) + 1;
    const ampm = h < 12 ? "am" : "pm";
    return `${h12}:${pad(m)} ${ampm}`;
  }

  /* ---------- Mobile nav ---------- */
  function initNav() {
    const toggle = $(".nav-toggle");
    const nav = $(".nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", nav.classList.contains("is-open"));
      });
    }

    // Active link highlight
    const here = location.pathname.split("/").pop() || "index.html";
    $$(".nav a").forEach(a => {
      const href = a.getAttribute("href");
      if (href === here || (here === "" && href === "index.html")) {
        a.classList.add("active");
      }
    });
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    const y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Prayer times ---------- */
  async function loadPrayerTimes() {
    const summary = $("#prayer-summary");
    const tableBody = $("#prayer-table-body");
    const topbarNext = $("#topbar-next-prayer");
    if (!summary && !tableBody && !topbarNext) return;

    let data;
    try {
      const res = await fetch("data/prayer-times.json", { cache: "no-store" });
      data = await res.json();
    } catch (err) {
      if (summary) summary.innerHTML = "<p class='muted'>Prayer times unavailable. Please check back later.</p>";
      console.error("Prayer times fetch error:", err);
      return;
    }

    const today = todayKey();
    const entry = (data.days && data.days[today]) || data.default || null;
    if (!entry) {
      if (summary) summary.innerHTML = "<p class='muted'>No prayer times configured for today.</p>";
      return;
    }

    // Determine next prayer
    const now = new Date();
    let nextName = null, nextTime = null;
    for (const p of PRAYERS) {
      const t = parseTimeToToday(entry[p] && entry[p].athan);
      if (t && t > now) { nextName = p; nextTime = t; break; }
    }

    // Top-bar next-prayer banner
    if (topbarNext) {
      if (nextName && nextTime) {
        topbarNext.innerHTML = `Next prayer: <strong>${nextName}</strong> at <strong>${fmtTime12(entry[nextName].athan)}</strong>`;
      } else {
        topbarNext.textContent = `Tomorrow's Fajr: ${fmtTime12((data.default && data.default.Fajr && data.default.Fajr.athan) || "")}`;
      }
    }

    // Summary cards
    if (summary) {
      summary.innerHTML = "";
      PRAYERS.forEach(p => {
        const row = entry[p] || {};
        const card = document.createElement("div");
        card.className = "pcard" + (p === nextName ? " is-next" : "");
        card.innerHTML = `
          <div class="label">${p}</div>
          <div class="athan">${fmtTime12(row.athan)}</div>
          <div class="iqamah">Iqamah ${fmtTime12(row.iqamah)}</div>
        `;
        summary.appendChild(card);
      });
    }

    // Detailed table
    if (tableBody) {
      tableBody.innerHTML = "";
      PRAYERS.forEach(p => {
        const row = entry[p] || {};
        const tr = document.createElement("tr");
        if (p === nextName) tr.className = "next-row";
        tr.innerHTML = `
          <td><strong>${p}</strong></td>
          <td>${fmtTime12(row.athan)}</td>
          <td>${fmtTime12(row.iqamah)}</td>
        `;
        tableBody.appendChild(tr);
      });
    }

    // "Updated" stamp
    const stamp = $("#prayer-updated");
    if (stamp && data.updated) stamp.textContent = `Last updated: ${data.updated}`;
  }

  /* ---------- Events ---------- */
  async function loadEvents() {
    const list = $("#events-list");
    const upcomingHome = $("#upcoming-events");
    if (!list && !upcomingHome) return;

    let data;
    try {
      const res = await fetch("data/events.json", { cache: "no-store" });
      data = await res.json();
    } catch (err) {
      const target = list || upcomingHome;
      if (target) target.innerHTML = "<p class='muted'>Events unavailable. Please check back later.</p>";
      console.error("Events fetch error:", err);
      return;
    }

    const today = new Date(); today.setHours(0,0,0,0);
    const events = (data.events || [])
      .map(e => ({...e, _date: new Date(e.date + "T" + (e.start_time || "00:00"))}))
      .filter(e => !isNaN(e._date))
      .sort((a, b) => a._date - b._date);

    const upcoming = events.filter(e => e._date >= today);

    function renderCard(e) {
      const d = e._date;
      const day = d.getDate();
      const month = d.toLocaleString("en-GB", { month: "short" }).toUpperCase();
      const time = e.start_time ? fmtTime12(e.start_time) : "";
      const badges = [];
      if (e.free) badges.push('<span class="badge badge--free">Free</span>');
      if (e.registration_required) badges.push('<span class="badge">Registration</span>');
      if (e.full) badges.push('<span class="badge badge--full">Full</span>');

      const regBtn = e.registration_url && !e.full
        ? `<a class="btn btn-primary" href="${e.registration_url}" target="_blank" rel="noopener">Register</a>`
        : "";
      const infoBtn = e.info_url
        ? `<a class="btn btn-outline" href="${e.info_url}" target="_blank" rel="noopener">More info</a>`
        : "";

      return `
        <article class="event-card">
          <div class="event-date">
            <div class="day">${day}</div>
            <div class="month">${month}</div>
          </div>
          <div class="event-body">
            <h3>${e.title}</h3>
            <div class="event-meta">
              ${time ? "🕒 " + time + " &nbsp;•&nbsp; " : ""}${e.location || "Al-Habib Islamic Centre"}
            </div>
            <p>${e.description || ""}</p>
            <div>${badges.join(" ")}</div>
          </div>
          <div class="event-actions">
            ${regBtn}${infoBtn}
          </div>
        </article>
      `;
    }

    if (upcomingHome) {
      const next = upcoming.slice(0, 3);
      upcomingHome.innerHTML = next.length
        ? next.map(renderCard).join("")
        : "<p class='muted'>No upcoming events scheduled. Check back soon, inshā’Allāh.</p>";
    }

    if (list) {
      list.innerHTML = upcoming.length
        ? upcoming.map(renderCard).join("")
        : "<p class='muted'>No upcoming events scheduled. Check back soon, inshā’Allāh.</p>";

      // Past events (collapsed)
      const past = events.filter(e => e._date < today).reverse();
      const pastWrap = $("#past-events");
      if (pastWrap && past.length) {
        pastWrap.innerHTML = past.slice(0, 6).map(renderCard).join("");
      }
    }
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initYear();
    loadPrayerTimes();
    loadEvents();
  });
})();
