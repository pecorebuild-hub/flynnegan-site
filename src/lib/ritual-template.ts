import fs from "fs";
import path from "path";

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
  aboutBackground?: string;
  affirmation?: string;
  safetyRules?: string[];
  cards: RitualCardConfig[];
  videoFile: string;
  downloads: RitualDownloadConfig[];
  kit?: RitualKitItemConfig[];
  links: {
    website: string;
    fetlife: string;
    fetlifeQr?: string;
    quiz?: string;
    taskWheel?: string;
    donate?: string;
  };
};

function getEmbeddedQrDataUrl(): string | null {
  try {
    const qrPath = path.join(process.cwd(), "public", "assets", "fetlife-qr.jpg");
    if (fs.existsSync(qrPath)) {
      const b64 = fs.readFileSync(qrPath).toString("base64");
      return `data:image/jpeg;base64,${b64}`;
    }
  } catch {
    // ignore
  }
  return null;
}

function getEmbeddedAssetDataUrl(fileName: string, mimeType: string): string {
  const assetPath = path.join(process.cwd(), "public", "assets", fileName);
  const b64 = fs.readFileSync(assetPath).toString("base64");
  return `data:${mimeType};base64,${b64}`;
}

export function buildRitualHtml(config: RitualConfig): string {
  const embeddedQr = getEmbeddedQrDataUrl();
  const uiAssets = {
    sideBackground: getEmbeddedAssetDataUrl("ritual-ui-block.png", "image/png"),
    quizIcon: getEmbeddedAssetDataUrl("ritual-quiz-icon.png", "image/png"),
    wheelIcon: getEmbeddedAssetDataUrl("ritual-wheel-icon.png", "image/png"),
    donateIcon: getEmbeddedAssetDataUrl("ritual-donate-icon.png", "image/png"),
    modalFrame: getEmbeddedAssetDataUrl("ritual-modal-frame.jpg", "image/jpeg"),
  };
  const resolvedLinks = {
    ...config.links,
    fetlifeQr:
      (!config.links.fetlifeQr || config.links.fetlifeQr === "/assets/fetlife-qr.jpg") &&
      embeddedQr
        ? embeddedQr
        : config.links.fetlifeQr || "https://www.gayart.studio/assets/fetlife-qr.jpg",
  };

  const resolvedConfig: RitualConfig = {
    ...config,
    links: resolvedLinks,
  };

  const safeJson = JSON.stringify(resolvedConfig, null, 2).replace(/<\//g, "<\\/");
  const safeTitle = config.title.replace(/</g, "&lt;").replace(/>/g, "&gt;");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #050507;
      --surface: #0b0b0f;
      --text: #b8afa1;
      --text-bright: #e0d9ce;
      --muted: #787066;
      --hairline: rgba(168, 159, 145, 0.16);
      --hairline-strong: rgba(168, 159, 145, 0.36);
      --font-main: "Bricolage Grotesque", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
      --font-display: var(--font-main);
    }

    * {
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
      min-height: 100%;
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-main);
      font-size: 17px;
      -webkit-font-smoothing: antialiased;
    }

    body {
      position: relative;
      display: flex;
      flex-direction: column;
      min-height: 100dvh;
    }

    /* Full-page background layer for About */
    .page-bg {
      position: fixed;
      inset: 0;
      z-index: 0;
      background-size: cover;
      background-position: center;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.35s ease;
    }

    .page-bg.visible {
      opacity: 1;
    }

    .page-bg::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(5, 5, 7, 0.72) 0%, rgba(5, 5, 7, 0.88) 100%);
    }

    .sanctuary-header,
    .sanctuary-body,
    .sanctuary-footer {
      position: relative;
      z-index: 1;
    }

    /* Header */
    .sanctuary-header {
      border-bottom: 1px solid var(--hairline);
      padding: 1rem 1.5rem 0.75rem;
      background: rgba(5, 5, 7, 0.92);
      backdrop-filter: blur(8px);
      position: sticky;
      top: 0;
      z-index: 20;
    }

    .ritual-title {
      margin: 0 0 0.75rem;
      font-family: var(--font-display);
      font-size: clamp(1.15rem, 2vw, 1.45rem);
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--text-bright);
    }

    .tabs-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem 0.65rem;
    }

    .tab-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      border: 1px solid rgba(184, 155, 106, 0.3);
      border-radius: 10px;
      background: linear-gradient(180deg, #272538 0%, #191826 100%);
      color: #dfe2ee;
      font-family: var(--font-main);
      font-size: 0.78rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      padding: 0.65rem 1rem;
      cursor: pointer;
      user-select: none;
      box-shadow: 0 3px 0 #0c0b13, 0 6px 12px rgba(0, 0, 0, 0.42);
      transition: transform 0.15s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, background 0.22s ease, color 0.2s ease;
    }

    .tab-btn:hover {
      background: linear-gradient(180deg, #35324b 0%, #222031 100%);
      color: #fff;
      transform: translateY(-1px);
      box-shadow: 0 4px 0 #0c0b13, 0 9px 16px rgba(0, 0, 0, 0.56);
    }

    .tab-btn.active {
      border-color: #d4c4a8;
      background: linear-gradient(180deg, #d4c4a8 0%, #ad9a79 100%);
      color: #111014;
      box-shadow: 0 3px 0 #62543f, 0 7px 14px rgba(0, 0, 0, 0.45);
    }

    .tab-btn:active {
      transform: translateY(2px);
      box-shadow: 0 1px 0 #0c0b13, 0 3px 7px rgba(0, 0, 0, 0.4);
    }

    .tab-btn:focus-visible,
    .proceed-btn:focus-visible,
    .side-action-btn:focus-visible,
    .icon-btn:focus-visible,
    .download-btn:focus-visible,
    .kit-card:focus-visible {
      outline: 2px solid #d7c19a;
      outline-offset: 3px;
    }

    .tab-btn-ritual {
      border-color: #cfc0aa;
      background: linear-gradient(180deg, #cfc0aa 0%, #aa9675 100%);
      color: #050507;
    }

    .tab-btn-ritual svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .tab-btn-ritual:hover,
    .tab-btn-ritual.active {
      background: linear-gradient(180deg, #e5dac9 0%, #c1ae8d 100%);
      color: #050507;
      border-color: #e5dac9;
    }

    /* Main Layout with Side Rail */
    .sanctuary-body {
      flex: 1;
      display: grid;
      grid-template-columns: minmax(0, 1fr) 285px;
      gap: 1.5rem;
      align-items: center;
      padding: 1.75rem 1.5rem;
      min-height: 0;
      max-width: 1320px;
      width: 100%;
      margin: 0 auto;
    }

    .workspace {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-width: 0;
    }

    .panel {
      display: none;
      width: 100%;
      max-width: 780px;
      animation: fadeIn 0.25s ease;
    }

    .panel.active {
      display: block;
    }

    .panel.panel-wide {
      max-width: 1000px;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(3px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Side Action Rail (3 Large Icon Buttons) */
    .side-rail {
      min-height: 340px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 0.7rem;
      align-self: center;
      padding: 2rem 1.25rem;
      background: url("${uiAssets.sideBackground}") center / 100% 100% no-repeat;
    }

    .side-action-btn {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      min-height: 72px;
      padding: 0.7rem 0.75rem;
      border: 1px solid rgba(184, 155, 106, 0.42);
      border-radius: 10px;
      background: linear-gradient(180deg, rgba(36, 35, 52, 0.96) 0%, rgba(23, 22, 34, 0.96) 100%);
      color: var(--text-bright);
      text-decoration: none;
      user-select: none;
      box-shadow: 0 3px 0 #0b0a11, 0 6px 14px rgba(0, 0, 0, 0.45);
      transition: transform 0.15s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, background 0.22s ease, border-color 0.2s ease;
    }

    .side-action-btn:hover {
      border-color: rgba(215, 193, 154, 0.78);
      background: linear-gradient(180deg, rgba(53, 50, 75, 0.98) 0%, rgba(34, 32, 49, 0.98) 100%);
      transform: translateY(-1px);
      box-shadow: 0 4px 0 #0b0a11, 0 10px 18px rgba(0, 0, 0, 0.58);
    }

    .side-action-btn:active {
      transform: translateY(2px);
      box-shadow: 0 1px 0 #0b0a11, 0 3px 7px rgba(0, 0, 0, 0.4);
    }

    .side-action-icon {
      width: 48px;
      height: 48px;
      flex-shrink: 0;
      object-fit: contain;
    }

    .side-action-title {
      font-family: var(--font-display);
      font-size: 0.95rem;
      font-weight: 500;
      letter-spacing: 0.03em;
      line-height: 1.2;
    }

    .side-action-sub {
      font-size: 0.78rem;
      color: #b8afa1;
      margin-top: 0.15rem;
      line-height: 1.25;
    }

    /* About Tab */
    .about-card {
      position: relative;
      padding: 2rem;
      border: 18px solid transparent;
      border-image-source: url("${uiAssets.modalFrame}");
      border-image-slice: 14%;
      border-image-width: 18px;
      border-image-repeat: stretch;
      background: rgba(11, 11, 17, 0.92);
      backdrop-filter: blur(6px);
      box-shadow: 0 5px 8px rgba(0, 0, 0, 0.72);
    }

    .about-subtitle {
      margin: 0 0 1.25rem;
      font-family: var(--font-display);
      font-size: 1.55rem;
      font-weight: 600;
      color: var(--text-bright);
      line-height: 1.25;
    }

    .about-intro {
      margin: 0 0 1.5rem;
      line-height: 1.75;
      font-size: 1.08rem;
    }

    .affirmation-box {
      border-left: 2px solid var(--hairline-strong);
      border-top: 1px solid var(--hairline);
      border-right: 1px solid var(--hairline);
      border-bottom: 1px solid var(--hairline);
      padding: 1.15rem 1.4rem;
      margin: 0 0 1.75rem;
      background: rgba(5, 5, 7, 0.65);
      font-style: italic;
      color: var(--text-bright);
      line-height: 1.7;
      font-size: 1.05rem;
    }

    .safety-heading {
      margin: 0 0 0.65rem;
      font-family: var(--font-display);
      font-size: 0.88rem;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--muted);
    }

    .safety-list {
      margin: 0 0 2rem;
      padding-left: 1.25rem;
      line-height: 1.7;
      font-size: 1.02rem;
    }

    .safety-list li + li {
      margin-top: 0.45rem;
    }

    .proceed-btn {
      border: 1px solid #cfc0aa;
      border-radius: 10px;
      background: linear-gradient(180deg, #cfc0aa 0%, #aa9675 100%);
      color: #111014;
      font-family: var(--font-main);
      font-size: 0.84rem;
      font-weight: 600;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      padding: 0.8rem 1.5rem;
      cursor: pointer;
      user-select: none;
      box-shadow: 0 3px 0 #62543f, 0 7px 14px rgba(0, 0, 0, 0.42);
      transition: transform 0.15s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, background 0.22s ease;
    }

    .proceed-btn:hover {
      background: linear-gradient(180deg, #e5dac9 0%, #c1ae8d 100%);
      transform: translateY(-1px);
      box-shadow: 0 4px 0 #62543f, 0 10px 18px rgba(0, 0, 0, 0.55);
    }

    .proceed-btn:active {
      transform: translateY(2px);
      box-shadow: 0 1px 0 #62543f, 0 3px 7px rgba(0, 0, 0, 0.4);
    }

    /* Card Image Tab */
    .card-stage {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 100%;
    }

    .card-frame {
      max-height: calc(100dvh - 200px);
      max-width: 100%;
      border: 1px solid var(--hairline-strong);
      padding: 4px;
      background: var(--surface);
      cursor: zoom-in;
    }

    .card-frame img {
      display: block;
      max-height: calc(100dvh - 212px);
      max-width: 100%;
      width: auto;
      height: auto;
      object-fit: contain;
    }

    .card-hint {
      margin-top: 0.6rem;
      font-size: 0.8rem;
      letter-spacing: 0.08em;
      color: var(--muted);
    }

    /* Lightbox (Cards + QR) */
    .lightbox {
      position: fixed;
      inset: 0;
      background: rgba(5, 5, 7, 0.96);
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
      display: block;
      max-width: min(80vw, 440px);
      max-height: 76vh;
      object-fit: contain;
    }

    .lightbox-frame {
      max-width: min(92vw, 520px);
      max-height: 90vh;
      padding: 0.75rem;
      border: 18px solid transparent;
      border-image-source: url("${uiAssets.modalFrame}");
      border-image-slice: 14%;
      border-image-width: 18px;
      border-image-repeat: stretch;
      background: rgba(5, 5, 7, 0.94);
    }

    /* Video Player Tab */
    .player-shell {
      position: relative;
      width: 100%;
      background: #000;
      border: 18px solid transparent;
      border-image-source: url("${uiAssets.modalFrame}");
      border-image-slice: 14%;
      border-image-width: 18px;
      border-image-repeat: stretch;
      overflow: hidden;
      box-shadow: 0 5px 8px rgba(0, 0, 0, 0.72);
    }

    .player-shell video {
      display: block;
      width: 100%;
      max-height: calc(100dvh - 205px);
      min-height: 280px;
      background: #000;
    }

    .player-shell:fullscreen,
    .player-shell:-webkit-full-screen {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100vw;
      height: 100vh;
      height: 100dvh;
      border: 0;
      border-image: none;
      box-shadow: none;
    }

    .player-shell:fullscreen video,
    .player-shell:-webkit-full-screen video {
      width: 100%;
      height: 100%;
      max-height: none;
      min-height: 0;
      object-fit: contain;
    }

    .player-shell:fullscreen.idle,
    .player-shell:-webkit-full-screen.idle {
      cursor: none;
    }

    .player-controls {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      gap: 0.7rem;
      padding: 0.75rem 1rem;
      background: linear-gradient(to top, rgba(5, 5, 7, 0.94), rgba(5, 5, 7, 0.5), transparent);
      transition: opacity 0.35s ease;
    }

    .player-shell.idle .player-controls {
      opacity: 0;
      pointer-events: none;
    }

    .icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 38px;
      height: 38px;
      border: 1px solid rgba(184, 155, 106, 0.38);
      border-radius: 9px;
      background: linear-gradient(180deg, #272538 0%, #191826 100%);
      color: #dfe2ee;
      box-shadow: 0 3px 0 #0c0b13, 0 5px 10px rgba(0, 0, 0, 0.45);
      cursor: pointer;
      padding: 0;
      flex-shrink: 0;
      transition: transform 0.15s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, background 0.22s ease, border-color 0.2s ease;
    }

    .icon-btn:hover {
      border-color: rgba(215, 193, 154, 0.78);
      background: linear-gradient(180deg, #35324b 0%, #222031 100%);
      transform: translateY(-1px);
      box-shadow: 0 4px 0 #0c0b13, 0 8px 14px rgba(0, 0, 0, 0.58);
    }

    .icon-btn:active {
      transform: translateY(2px);
      box-shadow: 0 1px 0 #0c0b13, 0 3px 7px rgba(0, 0, 0, 0.4);
    }

    .icon-btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .progress-range,
    .volume-range {
      -webkit-appearance: none;
      appearance: none;
      background: rgba(168, 159, 145, 0.26);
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
      font-family: var(--font-display);
      font-size: 0.78rem;
      color: var(--text);
      font-variant-numeric: tabular-nums;
      min-width: 84px;
      text-align: center;
    }

    /* Materials & Kit Tab */
    .materials-grid {
      display: grid;
      gap: 2rem;
    }

    .materials-card {
      padding: 2rem;
      border: 1px solid var(--hairline);
      background: rgba(11, 11, 15, 0.78);
      backdrop-filter: blur(6px);
    }

    .section-label {
      margin: 0 0 0.85rem;
      font-family: var(--font-display);
      font-size: 0.9rem;
      font-weight: 600;
      letter-spacing: 0.12em;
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
      padding: 0.85rem 1.05rem;
      border: 1px solid rgba(184, 155, 106, 0.3);
      border-radius: 10px;
      background: linear-gradient(180deg, #272538 0%, #191826 100%);
      color: var(--text-bright);
      text-decoration: none;
      box-shadow: 0 3px 0 #0c0b13, 0 6px 12px rgba(0, 0, 0, 0.42);
      transition: transform 0.15s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, background 0.22s ease, border-color 0.2s ease;
    }

    .download-btn:hover,
    .kit-card:hover {
      border-color: rgba(215, 193, 154, 0.78);
      background: linear-gradient(180deg, #35324b 0%, #222031 100%);
      transform: translateY(-1px);
      box-shadow: 0 4px 0 #0c0b13, 0 9px 16px rgba(0, 0, 0, 0.56);
    }

    .download-btn:active,
    .kit-card:active {
      transform: translateY(2px);
      box-shadow: 0 1px 0 #0c0b13, 0 3px 7px rgba(0, 0, 0, 0.4);
    }

    .kit-note {
      font-size: 0.85rem;
      color: var(--muted);
    }

    /* Footer */
    .sanctuary-footer {
      border-top: 1px solid var(--hairline);
      padding: 0.85rem 1.5rem;
      font-size: 0.85rem;
      letter-spacing: 0.06em;
      color: var(--muted);
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 0.65rem;
      flex-wrap: wrap;
      background: rgba(5, 5, 7, 0.92);
    }

    .sanctuary-footer a,
    .qr-trigger {
      color: var(--text);
      text-decoration: none;
      border-bottom: 1px solid transparent;
      background: none;
      border-top: none;
      border-left: none;
      border-right: none;
      font: inherit;
      cursor: pointer;
      padding: 0;
    }

    .sanctuary-footer a:hover,
    .qr-trigger:hover {
      color: var(--text-bright);
      border-bottom-color: var(--hairline-strong);
    }

    /* Mobile fixes */
    @media (max-width: 960px) {
      .sanctuary-header {
        position: relative;
        padding: 0.85rem 1rem 0.65rem;
      }
      .sanctuary-body {
        grid-template-columns: 1fr;
        align-items: start;
        padding: 1rem;
        gap: 1.25rem;
      }
      .about-card {
        padding: 1.25rem;
      }
      .about-card,
      .player-shell {
        border-width: 12px;
        border-image-width: 12px;
      }
      .materials-card {
        padding: 1.25rem;
      }
      .card-frame {
        max-height: none;
      }
      .card-frame img {
        max-height: 75dvh;
        width: 100%;
        height: auto;
      }
      .side-rail {
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        min-height: 0;
        margin-top: 0.25rem;
        padding: 1.75rem 1rem;
      }
      .side-action-btn {
        flex: 1 1 200px;
      }
    }

    @media (max-width: 520px) {
      .lightbox-frame {
        padding: 0.4rem;
        border-width: 10px;
        border-image-width: 10px;
      }

      .lightbox img {
        max-width: 78vw;
        max-height: 70vh;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .side-action-btn,
      .panel,
      .tab-btn,
      .proceed-btn,
      .icon-btn,
      .download-btn,
      .kit-card {
        transition: none;
        animation: none;
      }
    }
  </style>
</head>
<body>
  <div class="page-bg" id="page-bg"></div>

  <script type="application/json" id="ritual-config">
${safeJson}
  </script>

  <header class="sanctuary-header">
    <h1 class="ritual-title" id="ritual-title"></h1>
    <nav class="tabs-bar" id="tabs-bar" aria-label="Ritual sections"></nav>
  </header>

  <div class="sanctuary-body">
    <main class="workspace" id="workspace"></main>

    <aside class="side-rail" aria-label="Sanctuary Links">
      <a class="side-action-btn" id="side-quiz" href="https://www.gayart.studio/archetype" target="_blank" rel="noopener noreferrer">
        <img class="side-action-icon" src="${uiAssets.quizIcon}" alt="" aria-hidden="true" />
        <div>
          <div class="side-action-title">Archetype Quiz</div>
          <div class="side-action-sub">What Kind of Muse Are You?</div>
        </div>
      </a>

      <a class="side-action-btn" id="side-wheel" href="#" target="_blank" rel="noopener noreferrer">
        <img class="side-action-icon" src="${uiAssets.wheelIcon}" alt="" aria-hidden="true" />
        <div>
          <div class="side-action-title">Task Wheel</div>
          <div class="side-action-sub">Spin for a ritual directive</div>
        </div>
      </a>

      <a class="side-action-btn" id="side-donate" href="https://throne.com/flynnegan" target="_blank" rel="noopener noreferrer">
        <img class="side-action-icon" src="${uiAssets.donateIcon}" alt="" aria-hidden="true" />
        <div>
          <div class="side-action-title">Donate</div>
          <div class="side-action-sub">Tribute on Throne</div>
        </div>
      </a>
    </aside>
  </div>

  <footer class="sanctuary-footer">
    <span>Master Flynn:</span>
    <a id="footer-website" href="#" target="_blank" rel="noopener noreferrer">gayart.studio</a>
    <span>·</span>
    <a id="footer-fetlife" href="https://fetlife.com/Maitre_Flynn" target="_blank" rel="noopener noreferrer">FetLife</a>
    <button type="button" class="qr-trigger" id="qr-trigger" style="display:none;">(QR)</button>
  </footer>

  <div class="lightbox" id="lightbox" aria-hidden="true">
    <div class="lightbox-frame">
      <img id="lightbox-img" src="" alt="Expanded view" />
    </div>
  </div>

  <script>
    (function () {
      const cfg = JSON.parse(document.getElementById("ritual-config").textContent);
      const titleEl = document.getElementById("ritual-title");
      const tabsBar = document.getElementById("tabs-bar");
      const workspace = document.getElementById("workspace");
      const lightbox = document.getElementById("lightbox");
      const lightboxImg = document.getElementById("lightbox-img");
      const pageBg = document.getElementById("page-bg");

      titleEl.textContent = cfg.title;
      document.getElementById("footer-website").href = cfg.links.website || "https://gayart.studio";
      document.getElementById("footer-fetlife").href = cfg.links.fetlife || "https://fetlife.com/Maitre_Flynn";
      document.getElementById("side-quiz").href = cfg.links.quiz || cfg.links.quizUrl || "https://www.gayart.studio/archetype";
      document.getElementById("side-wheel").href = cfg.links.taskWheel || cfg.links.taskWheelUrl || "#";
      document.getElementById("side-donate").href = cfg.links.donate || cfg.links.donateUrl || "https://throne.com/flynnegan";

      if (cfg.aboutBackground) {
        pageBg.style.backgroundImage = 'url("' + cfg.aboutBackground + '")';
      }

      const qrBtn = document.getElementById("qr-trigger");
      if (cfg.links.fetlifeQr) {
        qrBtn.style.display = "inline";
        qrBtn.addEventListener("click", () => {
          lightboxImg.src = cfg.links.fetlifeQr;
          lightbox.classList.add("open");
        });
      }

      const tabs = [
        { id: "about", label: "About" },
        ...cfg.cards.map((c, idx) => ({ id: "card-" + idx, label: c.tabName })),
        { id: "ritual", label: "The Ritual", isRitual: true },
        { id: "materials", label: "Materials & Kit" }
      ];

      function activateTab(tabId) {
        document.querySelectorAll(".tab-btn").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.tab === tabId);
        });
        document.querySelectorAll(".panel").forEach((panel) => {
          panel.classList.toggle("active", panel.id === "panel-" + tabId);
        });
        if (cfg.aboutBackground) {
          pageBg.classList.toggle("visible", tabId === "about" || tabId === "materials");
        }
      }

      tabs.forEach((tab) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tab-btn" + (tab.isRitual ? " tab-btn-ritual" : "");
        btn.dataset.tab = tab.id;
        if (tab.isRitual) {
          btn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span>' + tab.label + "</span>";
        } else {
          btn.textContent = tab.label;
        }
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
        '<div class="about-card">' +
        (cfg.subtitle ? '<p class="about-subtitle">' + cfg.subtitle + "</p>" : "") +
        (cfg.aboutIntro ? '<p class="about-intro">' + cfg.aboutIntro + "</p>" : "") +
        (cfg.affirmation ? '<blockquote class="affirmation-box">' + cfg.affirmation + "</blockquote>" : "") +
        '<p class="safety-heading">Solo Safety</p>' +
        '<ul class="safety-list">' + safetyHtml + "</ul>" +
        '<button type="button" class="proceed-btn" id="proceed-btn">Proceed to ' + firstCardLabel + " &rarr;</button>" +
        "</div>";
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

      // The Ritual (Icon-based Video Player)
      const ICON_PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
      const ICON_PAUSE = '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
      const ICON_VOL = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>';
      const ICON_MUTE = '<svg viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>';
      const ICON_FS = '<svg viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>';

      const ritualPanel = document.createElement("section");
      ritualPanel.className = "panel panel-wide";
      ritualPanel.id = "panel-ritual";
      ritualPanel.innerHTML =
        '<div class="player-shell" id="player-shell">' +
        '  <video id="ritual-video" playsinline preload="metadata" src="' + (cfg.videoFile || "") + '"></video>' +
        '  <div class="player-controls" id="player-controls">' +
        '    <button type="button" class="icon-btn" id="play-btn" aria-label="Play or Pause">' + ICON_PLAY + "</button>" +
        '    <input type="range" class="progress-range" id="progress-range" min="0" max="100" value="0" step="0.1" aria-label="Seek" />' +
        '    <span class="time-readout" id="time-readout">0:00 / 0:00</span>' +
        '    <button type="button" class="icon-btn" id="mute-btn" aria-label="Mute or Unmute">' + ICON_VOL + "</button>" +
        '    <input type="range" class="volume-range" id="volume-range" min="0" max="1" step="0.02" value="1" aria-label="Volume" />' +
        '    <button type="button" class="icon-btn" id="fs-btn" aria-label="Fullscreen">' + ICON_FS + "</button>" +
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
        playBtn.innerHTML = ICON_PAUSE;
        requestWakeLock();
        wakeControls();
      });
      video.addEventListener("pause", () => {
        playBtn.innerHTML = ICON_PLAY;
        releaseWakeLock();
        wakeControls();
      });
      video.addEventListener("ended", () => {
        playBtn.innerHTML = ICON_PLAY;
        releaseWakeLock();
        wakeControls();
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
        muteBtn.innerHTML = video.muted ? ICON_MUTE : ICON_VOL;
      });

      volumeRange.addEventListener("input", () => {
        const v = parseFloat(volumeRange.value);
        video.volume = v;
        video.muted = v === 0;
        muteBtn.innerHTML = video.muted ? ICON_MUTE : ICON_VOL;
        localStorage.setItem("ritual_volume", String(v));
      });

      fsBtn.addEventListener("click", () => {
        if (document.fullscreenElement === shell) {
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
      shell.addEventListener("pointermove", wakeControls);
      shell.addEventListener("touchstart", wakeControls);
      shell.addEventListener("focusin", wakeControls);
      document.addEventListener("fullscreenchange", () => {
        fsBtn.setAttribute(
          "aria-label",
          document.fullscreenElement === shell ? "Exit fullscreen" : "Fullscreen",
        );
        wakeControls();
      });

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
        '<div class="materials-card"><div class="materials-grid">' +
        '  <div><p class="section-label">Downloads</p><div class="download-list">' + (downloadsHtml || '<p class="kit-note">No files attached.</p>') + "</div></div>" +
        (kitHtml ? '  <div><p class="section-label">Curated Kit</p><div class="kit-list">' + kitHtml + "</div></div>" : "") +
        "</div></div>";
      workspace.appendChild(materialsPanel);

      activateTab("about");
    })();
  </script>
</body>
</html>
`;
}
