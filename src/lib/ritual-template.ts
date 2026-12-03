export type RitualCardConfig = {
  tabName: string;
  image: string;
};

export type RitualDownloadConfig = {
  label: string;
  file: string;
};

export type RitualKitItemConfig = {
  title: string;
  note?: string;
  url: string;
};

export type RitualConfig = {
  title: string;
  subtitle?: string;
  aboutIntro?: string;
  affirmation?: string;
  safetyRules?: string[];
  cards: RitualCardConfig[];
  videoFile: string;
  downloads: RitualDownloadConfig[];
  kit?: RitualKitItemConfig[];
  links: {
    website: string;
    fetlife: string;
  };
};

export function buildRitualHtml(config: RitualConfig): string {
  const safeJson = JSON.stringify(config, null, 2).replace(/<\//g, "<\\/");
  const safeTitle = config.title.replace(/</g, "&lt;").replace(/>/g, "&gt;");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  <style>
    :root {
      --bg: #050507;
      --surface: #0b0b0f;
      --text: #a89f91;
      --text-bright: #d4cdc2;
      --muted: #6e675d;
      --hairline: rgba(168, 159, 145, 0.16);
      --hairline-strong: rgba(168, 159, 145, 0.34);
    }

    * {
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
      height: 100%;
      background: var(--bg);
      color: var(--text);
      font-family: "Georgia", "Times New Roman", serif;
      -webkit-font-smoothing: antialiased;
    }

    body {
      display: flex;
      flex-direction: column;
      min-height: 100dvh;
    }

    /* Header */
    .sanctuary-header {
      border-bottom: 1px solid var(--hairline);
      padding: 1rem 1.5rem 0.75rem;
      background: rgba(5, 5, 7, 0.94);
      position: sticky;
      top: 0;
      z-index: 20;
    }

    .ritual-title {
      margin: 0 0 0.75rem;
      font-size: clamp(0.9rem, 1.5vw, 1.05rem);
      font-weight: 400;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--text-bright);
    }

    .tabs-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem 0.65rem;
    }

    .tab-btn {
      background: transparent;
      border: 1px solid transparent;
      color: var(--muted);
      font-family: inherit;
      font-size: 0.85rem;
      letter-spacing: 0.08em;
      padding: 0.38rem 0.75rem;
      cursor: pointer;
      transition: color 0.2s ease, border-color 0.2s ease;
    }

    .tab-btn:hover {
      color: var(--text-bright);
    }

    .tab-btn.active {
      color: var(--text-bright);
      border-color: var(--hairline-strong);
      background: rgba(168, 159, 145, 0.04);
    }

    /* Main Workspace */
    .workspace {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1.75rem 1.5rem;
      min-height: 0;
    }

    .panel {
      display: none;
      width: 100%;
      max-width: 760px;
      animation: fadeIn 0.25s ease;
    }

    .panel.active {
      display: block;
    }

    .panel.panel-wide {
      max-width: 1040px;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(3px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* About Tab */
    .about-subtitle {
      margin: 0 0 1.25rem;
      font-size: 1.2rem;
      font-style: italic;
      color: var(--text-bright);
    }

    .about-intro {
      margin: 0 0 1.5rem;
      line-height: 1.7;
      font-size: 1rem;
    }

    .affirmation-box {
      border-left: 2px solid var(--hairline-strong);
      border-top: 1px solid var(--hairline);
      border-right: 1px solid var(--hairline);
      border-bottom: 1px solid var(--hairline);
      padding: 1.1rem 1.35rem;
      margin: 0 0 1.75rem;
      background: var(--surface);
      font-style: italic;
      color: var(--text-bright);
      line-height: 1.65;
    }

    .safety-heading {
      margin: 0 0 0.65rem;
      font-size: 0.78rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--muted);
    }

    .safety-list {
      margin: 0 0 2rem;
      padding-left: 1.2rem;
      line-height: 1.65;
    }

    .safety-list li + li {
      margin-top: 0.45rem;
    }

    .proceed-btn {
      background: transparent;
      border: 1px solid var(--hairline-strong);
      color: var(--text-bright);
      font-family: inherit;
      font-size: 0.9rem;
      letter-spacing: 0.08em;
      padding: 0.65rem 1.25rem;
      cursor: pointer;
      transition: background 0.2s ease, border-color 0.2s ease;
    }

    .proceed-btn:hover {
      background: rgba(168, 159, 145, 0.08);
      border-color: var(--text-bright);
    }

    /* Card Image Tab */
    .card-stage {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .card-frame {
      max-height: calc(100dvh - 190px);
      max-width: 100%;
      border: 1px solid var(--hairline-strong);
      padding: 4px;
      background: var(--surface);
      cursor: zoom-in;
    }

    .card-frame img {
      display: block;
      max-height: calc(100dvh - 202px);
      max-width: 100%;
      width: auto;
      height: auto;
      object-fit: contain;
    }

    .card-hint {
      margin-top: 0.6rem;
      font-size: 0.75rem;
      letter-spacing: 0.08em;
      color: var(--muted);
    }

    /* Fullscreen Zoom Lightbox */
    .lightbox {
      position: fixed;
      inset: 0;
      background: rgba(5, 5, 7, 0.97);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 100;
      padding: 1rem;
      cursor: zoom-out;
    }

    .lightbox.open {
      display: flex;
    }

    .lightbox img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      border: 1px solid var(--hairline-strong);
    }

    /* Video Player Tab */
    .player-shell {
      position: relative;
      width: 100%;
      background: #000;
      border: 1px solid var(--hairline);
      overflow: hidden;
    }

    .player-shell video {
      display: block;
      width: 100%;
      max-height: calc(100dvh - 195px);
      background: #000;
    }

    .player-controls {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      background: linear-gradient(to top, rgba(5, 5, 7, 0.92), rgba(5, 5, 7, 0.45), transparent);
      transition: opacity 0.35s ease;
    }

    .player-shell.idle .player-controls {
      opacity: 0;
      pointer-events: none;
    }

    .ctrl-btn {
      background: transparent;
      border: 1px solid var(--hairline);
      color: var(--text-bright);
      font-family: inherit;
      font-size: 0.78rem;
      letter-spacing: 0.06em;
      padding: 0.3rem 0.6rem;
      cursor: pointer;
      min-width: 54px;
    }

    .ctrl-btn:hover {
      border-color: var(--text-bright);
    }

    .progress-range,
    .volume-range {
      -webkit-appearance: none;
      appearance: none;
      background: rgba(168, 159, 145, 0.24);
      height: 3px;
      outline: none;
      cursor: pointer;
    }

    .progress-range {
      flex: 1;
    }

    .volume-range {
      width: 78px;
    }

    .progress-range::-webkit-slider-thumb,
    .volume-range::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background: var(--text-bright);
    }

    .time-readout {
      font-size: 0.75rem;
      color: var(--text);
      font-variant-numeric: tabular-nums;
      min-width: 82px;
      text-align: center;
    }

    /* Materials & Kit Tab */
    .materials-grid {
      display: grid;
      gap: 2rem;
    }

    .section-label {
      margin: 0 0 0.85rem;
      font-size: 0.78rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--muted);
    }

    .download-list,
    .kit-list {
      display: grid;
      gap: 0.65rem;
    }

    .download-btn,
    .kit-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      padding: 0.8rem 1rem;
      border: 1px solid var(--hairline);
      background: var(--surface);
      color: var(--text-bright);
      text-decoration: none;
      transition: border-color 0.2s ease, background 0.2s ease;
    }

    .download-btn:hover,
    .kit-card:hover {
      border-color: var(--hairline-strong);
      background: rgba(168, 159, 145, 0.05);
    }

    .kit-note {
      font-size: 0.85rem;
      color: var(--muted);
    }

    /* Footer */
    .sanctuary-footer {
      border-top: 1px solid var(--hairline);
      padding: 0.75rem 1.5rem;
      font-size: 0.8rem;
      letter-spacing: 0.06em;
      color: var(--muted);
      display: flex;
      justify-content: center;
      gap: 0.6rem;
      flex-wrap: wrap;
    }

    .sanctuary-footer a {
      color: var(--text);
      text-decoration: none;
      border-bottom: 1px solid transparent;
    }

    .sanctuary-footer a:hover {
      color: var(--text-bright);
      border-bottom-color: var(--hairline-strong);
    }
  </style>
</head>
<body>
  <script>
    const RITUAL_CONFIG = ${safeJson};
  </script>

  <header class="sanctuary-header">
    <h1 class="ritual-title" id="ritual-title"></h1>
    <nav class="tabs-bar" id="tabs-bar" aria-label="Ritual sections"></nav>
  </header>

  <main class="workspace" id="workspace"></main>

  <footer class="sanctuary-footer">
    <span>Master Flynn:</span>
    <a id="footer-website" href="#" target="_blank" rel="noopener noreferrer">gayart.studio</a>
    <span>·</span>
    <a id="footer-fetlife" href="#" target="_blank" rel="noopener noreferrer">FetLife</a>
  </footer>

  <div class="lightbox" id="lightbox" aria-hidden="true">
    <img id="lightbox-img" src="" alt="Expanded ritual card" />
  </div>

  <script>
    (function () {
      const cfg = RITUAL_CONFIG;
      const titleEl = document.getElementById("ritual-title");
      const tabsBar = document.getElementById("tabs-bar");
      const workspace = document.getElementById("workspace");
      const lightbox = document.getElementById("lightbox");
      const lightboxImg = document.getElementById("lightbox-img");

      titleEl.textContent = cfg.title;
      document.getElementById("footer-website").href = cfg.links.website || "https://gayart.studio";
      document.getElementById("footer-fetlife").href = cfg.links.fetlife || "https://fetlife.com";

      const tabs = [
        { id: "about", label: "About" },
        ...cfg.cards.map((c, idx) => ({ id: "card-" + idx, label: c.tabName })),
        { id: "ritual", label: "The Ritual" },
        { id: "materials", label: "Materials & Kit" }
      ];

      function activateTab(tabId) {
        document.querySelectorAll(".tab-btn").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.tab === tabId);
        });
        document.querySelectorAll(".panel").forEach((panel) => {
          panel.classList.toggle("active", panel.id === "panel-" + tabId);
        });
      }

      tabs.forEach((tab) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tab-btn";
        btn.dataset.tab = tab.id;
        btn.textContent = tab.label;
        btn.addEventListener("click", () => activateTab(tab.id));
        tabsBar.appendChild(btn);
      });

      // 1. About Panel
      const aboutPanel = document.createElement("section");
      aboutPanel.className = "panel";
      aboutPanel.id = "panel-about";
      const firstCardTab = cfg.cards.length ? "card-0" : "ritual";
      const firstCardLabel = cfg.cards.length ? cfg.cards[0].tabName : "The Ritual";
      const safetyHtml = (cfg.safetyRules || [
        "Zero self-bondage or breath restriction when practicing alone.",
        "Set a soft timer (25–45 minutes) before entering ritual headspace.",
        "Close with water, warmth, and three minutes of quiet grounding."
      ]).map((r) => "<li>" + r + "</li>").join("");

      aboutPanel.innerHTML =
        (cfg.subtitle ? '<p class="about-subtitle">' + cfg.subtitle + "</p>" : "") +
        (cfg.aboutIntro ? '<p class="about-intro">' + cfg.aboutIntro + "</p>" : "") +
        (cfg.affirmation ? '<blockquote class="affirmation-box">' + cfg.affirmation + "</blockquote>" : "") +
        '<p class="safety-heading">Solo Safety</p>' +
        '<ul class="safety-list">' + safetyHtml + "</ul>" +
        '<button type="button" class="proceed-btn" id="proceed-btn">Proceed to ' + firstCardLabel + " &rarr;</button>";
      workspace.appendChild(aboutPanel);
      aboutPanel.querySelector("#proceed-btn").addEventListener("click", () => activateTab(firstCardTab));

      // 2..N Card Panels
      cfg.cards.forEach((card, idx) => {
        const panel = document.createElement("section");
        panel.className = "panel panel-wide";
        panel.id = "panel-card-" + idx;
        panel.innerHTML =
          '<div class="card-stage">' +
          '<div class="card-frame"><img src="' + card.image + '" alt="' + card.tabName + '" /></div>' +
          '<div class="card-hint">Click image to zoom</div>' +
          "</div>";
        panel.querySelector(".card-frame").addEventListener("click", () => {
          lightboxImg.src = card.image;
          lightbox.classList.add("open");
        });
        workspace.appendChild(panel);
      });

      lightbox.addEventListener("click", () => {
        lightbox.classList.remove("open");
      });

      // The Ritual (Video Player)
      const ritualPanel = document.createElement("section");
      ritualPanel.className = "panel panel-wide";
      ritualPanel.id = "panel-ritual";
      ritualPanel.innerHTML =
        '<div class="player-shell" id="player-shell">' +
        '  <video id="ritual-video" playsinline preload="metadata" src="' + (cfg.videoFile || "") + '"></video>' +
        '  <div class="player-controls" id="player-controls">' +
        '    <button type="button" class="ctrl-btn" id="play-btn">Play</button>' +
        '    <input type="range" class="progress-range" id="progress-range" min="0" max="100" value="0" step="0.1" />' +
        '    <span class="time-readout" id="time-readout">0:00 / 0:00</span>' +
        '    <button type="button" class="ctrl-btn" id="mute-btn">Mute</button>' +
        '    <input type="range" class="volume-range" id="volume-range" min="0" max="1" step="0.02" value="1" />' +
        '    <button type="button" class="ctrl-btn" id="fs-btn">Full</button>' +
        "  </div>" +
        "</div>";
      workspace.appendChild(ritualPanel);

      const shell = ritualPanel.querySelector("#player-shell");
      const video = ritualPanel.querySelector("#ritual-video");
      const playBtn = ritualPanel.querySelector("#play-btn");
      const progress = ritualPanel.querySelector("#progress-range");
      const timeReadout = ritualPanel.querySelector("#time-readout");
      const muteBtn = ritualPanel.querySelector("#mute-btn");
      const volumeRange = ritualPanel.querySelector("#volume-range");
      const fsBtn = ritualPanel.querySelector("#fs-btn");

      let wakeLock = null;
      async function requestWakeLock() {
        try {
          if ("wakeLock" in navigator && !wakeLock) {
            wakeLock = await navigator.wakeLock.request("screen");
          }
        } catch (_) {}
      }
      function releaseWakeLock() {
        if (wakeLock) {
          wakeLock.release().catch(() => {});
          wakeLock = null;
        }
      }

      const savedVol = localStorage.getItem("ritual_volume");
      if (savedVol !== null) {
        const v = Math.min(1, Math.max(0, parseFloat(savedVol)));
        video.volume = v;
        volumeRange.value = String(v);
      }

      function fmt(sec) {
        if (!isFinite(sec)) return "0:00";
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return m + ":" + (s < 10 ? "0" + s : s);
      }

      function togglePlay() {
        if (video.paused) {
          video.play();
        } else {
          video.pause();
        }
      }

      playBtn.addEventListener("click", togglePlay);
      video.addEventListener("click", togglePlay);

      video.addEventListener("play", () => {
        playBtn.textContent = "Pause";
        requestWakeLock();
      });
      video.addEventListener("pause", () => {
        playBtn.textContent = "Play";
        releaseWakeLock();
      });
      video.addEventListener("ended", () => {
        playBtn.textContent = "Play";
        releaseWakeLock();
      });

      video.addEventListener("timeupdate", () => {
        const pct = video.duration ? (video.currentTime / video.duration) * 100 : 0;
        progress.value = String(pct);
        timeReadout.textContent = fmt(video.currentTime) + " / " + fmt(video.duration);
      });

      progress.addEventListener("input", () => {
        if (video.duration) {
          video.currentTime = (parseFloat(progress.value) / 100) * video.duration;
        }
      });

      muteBtn.addEventListener("click", () => {
        video.muted = !video.muted;
        muteBtn.textContent = video.muted ? "Unmute" : "Mute";
      });

      volumeRange.addEventListener("input", () => {
        const v = parseFloat(volumeRange.value);
        video.volume = v;
        video.muted = v === 0;
        muteBtn.textContent = video.muted ? "Unmute" : "Mute";
        localStorage.setItem("ritual_volume", String(v));
      });

      fsBtn.addEventListener("click", () => {
        if (document.fullscreenElement) {
          document.exitFullscreen();
        } else {
          shell.requestFullscreen().catch(() => {});
        }
      });

      let idleTimer;
      function wakeControls() {
        shell.classList.remove("idle");
        clearTimeout(idleTimer);
        if (!video.paused) {
          idleTimer = setTimeout(() => shell.classList.add("idle"), 3000);
        }
      }
      shell.addEventListener("mousemove", wakeControls);
      shell.addEventListener("touchstart", wakeControls);

      document.addEventListener("keydown", (e) => {
        if (e.code === "Space" && ritualPanel.classList.contains("active")) {
          e.preventDefault();
          togglePlay();
        }
      });

      // Materials & Kit Panel
      const materialsPanel = document.createElement("section");
      materialsPanel.className = "panel";
      materialsPanel.id = "panel-materials";

      const downloadsHtml = (cfg.downloads || [])
        .map(
          (d) =>
            '<a class="download-btn" href="' + d.file + '" download>' +
            "<span>&darr; " + d.label + "</span>" +
            '<span class="kit-note">Download</span>' +
            "</a>"
        )
        .join("");

      const kitHtml = (cfg.kit || [])
        .map(
          (k) =>
            '<a class="kit-card" href="' + k.url + '" target="_blank" rel="noopener noreferrer">' +
            "<div><div>" + k.title + "</div>" + (k.note ? '<div class="kit-note">' + k.note + "</div>" : "") + "</div>" +
            '<span class="kit-note">&rarr;</span>' +
            "</a>"
        )
        .join("");

      materialsPanel.innerHTML =
        '<div class="materials-grid">' +
        '  <div><p class="section-label">Downloads</p><div class="download-list">' + (downloadsHtml || '<p class="kit-note">No files attached.</p>') + "</div></div>" +
        (kitHtml ? '  <div><p class="section-label">Curated Kit</p><div class="kit-list">' + kitHtml + "</div></div>" : "") +
        "</div>";
      workspace.appendChild(materialsPanel);

      activateTab("about");
    })();
  </script>
</body>
</html>
`;
}
