import { useState, useRef, useEffect, useCallback } from "react";
import { font, rgba, theme } from "../design-system/tokens.mjs";
import { Credit, CupIcon, Dialog, DownloadIcon, EyeIcon, EyeOffIcon, Group, MoonIcon, Nav, PlusIcon, Segmented, SunIcon, Switch } from "./shell";

const SITE_URL = "https://julianhilgemann.com/start/?utm_source=github&utm_medium=referral&utm_campaign=lifeinweeks&utm_content=app";
const REPO_URL = "https://github.com/julianhilgemann/life_in_weeks_app";
const FONT = font.sans.join(", ");

const PALETTES = {
  "Full Custom": [
    { id: 1, name: "Infancy", startAge: 0, endAge: 2, color: "#8B5CF6" },
    { id: 2, name: "Early Childhood", startAge: 3, endAge: 5, color: "#D946EF" },
    { id: 3, name: "Elementary", startAge: 6, endAge: 11, color: "#F43F5E" },
    { id: 4, name: "Adolescence", startAge: 12, endAge: 17, color: "#F97316" },
    { id: 5, name: "Higher Education", startAge: 18, endAge: 22, color: "#EAB308" },
    { id: 6, name: "Early Career", startAge: 23, endAge: 35, color: "#22C55E" },
    { id: 7, name: "Peak Career", startAge: 36, endAge: 55, color: "#06B6D4" },
    { id: 8, name: "Pre-Retirement", startAge: 56, endAge: 64, color: "#3B82F6" },
    { id: 9, name: "Retirement", startAge: 65, endAge: 90, color: "#6366F1" },
  ],
  Heatmap: [
    { id: 1, name: "Infancy", startAge: 0, endAge: 2, color: "#5E4FA2" },
    { id: 2, name: "Early Childhood", startAge: 3, endAge: 5, color: "#3288BD" },
    { id: 3, name: "Elementary", startAge: 6, endAge: 11, color: "#66C2A5" },
    { id: 4, name: "Adolescence", startAge: 12, endAge: 17, color: "#ABDDA4" },
    { id: 5, name: "Higher Education", startAge: 18, endAge: 22, color: "#E6F598" },
    { id: 6, name: "Early Career", startAge: 23, endAge: 35, color: "#FEE08B" },
    { id: 7, name: "Peak Career", startAge: 36, endAge: 55, color: "#FDAE61" },
    { id: 8, name: "Pre-Retirement", startAge: 56, endAge: 64, color: "#F46D43" },
    { id: 9, name: "Retirement", startAge: 65, endAge: 90, color: "#D53E4F" },
  ],
  Pastel: [
    { id: 1, name: "Infancy", startAge: 0, endAge: 2, color: "#FFB3BA" },
    { id: 2, name: "Early Childhood", startAge: 3, endAge: 5, color: "#FFDFBA" },
    { id: 3, name: "Elementary", startAge: 6, endAge: 11, color: "#FFFFBA" },
    { id: 4, name: "Adolescence", startAge: 12, endAge: 17, color: "#B9F2FF" },
    { id: 5, name: "Higher Education", startAge: 18, endAge: 22, color: "#BAFFC9" },
    { id: 6, name: "Early Career", startAge: 23, endAge: 35, color: "#E2BAFF" },
    { id: 7, name: "Peak Career", startAge: 36, endAge: 55, color: "#FFC4E1" },
    { id: 8, name: "Pre-Retirement", startAge: 56, endAge: 64, color: "#FDE2E4" },
    { id: 9, name: "Retirement", startAge: 65, endAge: 90, color: "#E2F0CB" },
  ],
  Basic: [
    { id: 1, name: "Infancy", startAge: 0, endAge: 2, color: "#FF9B71" },
    { id: 2, name: "Early Childhood", startAge: 3, endAge: 5, color: "#FFD93D" },
    { id: 3, name: "Elementary", startAge: 6, endAge: 11, color: "#FF6B9D" },
    { id: 4, name: "Adolescence", startAge: 12, endAge: 17, color: "#B57BFF" },
    { id: 5, name: "Higher Education", startAge: 18, endAge: 22, color: "#4CC9F0" },
    { id: 6, name: "Early Career", startAge: 23, endAge: 35, color: "#4ADE80" },
    { id: 7, name: "Peak Career", startAge: 36, endAge: 55, color: "#38BDF8" },
    { id: 8, name: "Pre-Retirement", startAge: 56, endAge: 64, color: "#FB923C" },
    { id: 9, name: "Retirement", startAge: 65, endAge: 90, color: "#FDE68A" },
  ],
  "Black & White": [
    { id: 1, name: "Infancy", startAge: 0, endAge: 2, color: "#FFFFFF" },
    { id: 2, name: "Early Childhood", startAge: 3, endAge: 5, color: "#E6E6E6" },
    { id: 3, name: "Elementary", startAge: 6, endAge: 11, color: "#CCCCCC" },
    { id: 4, name: "Adolescence", startAge: 12, endAge: 17, color: "#B3B3B3" },
    { id: 5, name: "Higher Education", startAge: 18, endAge: 22, color: "#999999" },
    { id: 6, name: "Early Career", startAge: 23, endAge: 35, color: "#808080" },
    { id: 7, name: "Peak Career", startAge: 36, endAge: 55, color: "#4D4D4D" },
    { id: 8, name: "Pre-Retirement", startAge: 56, endAge: 64, color: "#1A1A1A" },
    { id: 9, name: "Retirement", startAge: 65, endAge: 90, color: "#000000" },
  ]
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_COL = [0, 4, 8, 13, 17, 21, 26, 30, 35, 39, 43, 48];

const EXPORT_PRESETS = [
  { label: "HD  (1×)", cellPx: 14, gapPx: 3 },
  { label: "2K  (2×)", cellPx: 20, gapPx: 4 },
  { label: "4K  (3×)", cellPx: 28, gapPx: 5 },
  { label: "iPhone Pro", cellPx: 22, gapPx: 4 },
  { label: "A3 Print", cellPx: 34, gapPx: 6 },
];

function drawLifeGrid(canvas, {
  birthday, phases, title, darkMode, showLegend, showTitle, gridOnly, rounding,
  cellPx = 10, gapPx = 2,
}) {
  const birthDate = new Date(birthday + "T00:00:00");
  const now = new Date();

  // Map real time to a strict 52-weeks-per-year scale to align with the grid
  const exactAge = (now - birthDate) / (365.25 * 24 * 60 * 60 * 1000);
  const livedWeeks = Math.max(0, Math.floor(exactAge * 52));
  const totalWeeks = 90 * 52;

  const age = exactAge.toFixed(1);
  const bornStr = `Born ${birthDate.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`;
  const ageStr = `Age ${isNaN(age) ? '0' : age}`;

  const getColor = (absWeek) => {
    const a = absWeek / 52;
    for (const ph of phases) {
      if (!ph.hidden && a >= ph.startAge && a < ph.endAge + 1) return ph.color;
    }
    return null;
  };

  const step = cellPx + gapPx;
  const gridW = 52 * step - gapPx;
  const gridH = 90 * step - gapPx;

  // Always use fixed padding for width so the aspect ratio is stable
  // For gridOnly (Clean) mode, reduce padding to fill more space
  const padScale = gridOnly ? 0.4 : 1.0;
  const labelW = cellPx * 4.5 * padScale;
  const padX = cellPx * 5 * padScale;
  const padLeft = padX + labelW;
  const padRight = padX + labelW;

  canvas.width = Math.round(padLeft + gridW + padRight);
  // Enforce a 9:16 mobile phone proportion for the poster shape
  canvas.height = Math.round(canvas.width * (16 / 9));

  let headerH = 0, monthLabelH = 0, legendH = 0;

  if (!gridOnly) {
    headerH = cellPx * 18;
    monthLabelH = cellPx * 2.5;
    if (showLegend) {
      const cols = 4;
      const visiblePhases = phases.filter(ph => !ph.hidden);
      const rows = Math.ceil(visiblePhases.length / cols);
      legendH = rows > 0 ? cellPx * 3 + (rows * cellPx * 2) : 0;
    }
    if (!showTitle) {
      headerH -= cellPx * 4.5; // reduce header height if title off
    }
  }

  // Calculate the total height of current content to vertically center it
  const currentContentH = headerH + monthLabelH + gridH + legendH;

  // Track the ideal 16:9 vertical height
  let finalHeight = canvas.height;

  // Fallback: only increase height if elements physically cannot fit.
  // We prefer shrinking padding instead of increasing canvas size
  if (currentContentH > finalHeight - cellPx * 4) {
    finalHeight = Math.round(currentContentH + cellPx * 4);
  }

  canvas.height = finalHeight;

  // Vertically center the content in the fixed canvas, avoiding negative padding
  const padY = Math.max(cellPx * 2, (canvas.height - currentContentH) / 2);

  const ctx = canvas.getContext("2d");
  // The poster is drawn in the design system's theme of the same name.
  const { color, alpha } = theme(darkMode ? "dark" : "light");
  const BG = color.surface;
  const INK = color.ink.strong;
  const MUTED = color.ink.muted;
  const FUTURE_F = rgba(color.contrast, alpha.wash.DEFAULT);
  const FUTURE_S = rgba(color.contrast, alpha.line.strong);

  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  let gridStartX = padLeft;
  let gridStartY = padY;

  // ── Header ────────────────────────────────────────────────
  if (!gridOnly) {
    const cx = canvas.width / 2;
    let currentY = padY + cellPx * 2;

    if (showTitle) {
      // Title
      const titleSize = Math.round(cellPx * 3.2);
      ctx.fillStyle = INK;
      ctx.font = `700 ${titleSize}px ${FONT}`;
      ctx.textAlign = "center";
      ctx.letterSpacing = `${-0.02 * titleSize}px`;
      ctx.fillText(title, cx, currentY);
      ctx.letterSpacing = "0px";
      currentY += cellPx * 4;
    } else {
      currentY += cellPx;
    }

    // Loading Bar
    const barW = cellPx * 30;
    const barH = Math.max(Math.round(cellPx * 0.9), 5);

    // Bar Background
    ctx.fillStyle = rgba(color.contrast, alpha.line.DEFAULT);
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(cx - barW / 2, currentY, barW, barH, barH / 2);
    else ctx.rect(cx - barW / 2, currentY, barW, barH);
    ctx.fill();

    // Bar Fill
    const fillPerc = Math.min(1, Math.max(0, livedWeeks / totalWeeks));
    const fillW = isNaN(fillPerc) ? 0 : barW * fillPerc;
    ctx.fillStyle = color.primary.DEFAULT;
    if (fillW > 0) {
      ctx.beginPath();
      // Only round the left corners and potentially right corners based on progression
      if (ctx.roundRect) ctx.roundRect(cx - barW / 2, currentY, fillW, barH, barH / 2);
      else ctx.rect(cx - barW / 2, currentY, fillW, barH);
      ctx.fill();
    }

    // Pass / Left % Text
    const pctPassed = (fillPerc * 100).toFixed(1) + "%";
    const pctLeft = ((1 - fillPerc) * 100).toFixed(1) + "%";

    currentY += cellPx * 2.5;
    const pctSize = Math.max(Math.round(cellPx * 0.9), 8);
    ctx.font = `600 ${pctSize}px ${FONT}`;
    ctx.textAlign = "center";
    ctx.fillStyle = INK;
    ctx.fillText(`${pctPassed} passed   ·   ${pctLeft} remaining`, cx, currentY);

    // Born On
    const subSize = Math.round(cellPx * 1.1);
    currentY += cellPx * 3.5;
    ctx.font = `500 ${subSize}px ${FONT}`;
    ctx.fillStyle = MUTED;
    ctx.fillText(bornStr, cx, currentY);

    // Age
    currentY += cellPx * 2;
    ctx.fillText(ageStr, cx, currentY);

    // ── Month labels ─────────────────────────────────────────
    let birthMonthIdx = isNaN(birthDate.getMonth()) ? 0 : birthDate.getMonth();
    const shiftedMonths = [...MONTHS.slice(birthMonthIdx), ...MONTHS.slice(0, birthMonthIdx)];

    gridStartY = padY + headerH + monthLabelH;

    const mFont = Math.max(Math.round(cellPx * 0.9), 7);
    ctx.font = `600 ${mFont}px ${FONT}`;
    ctx.fillStyle = MUTED;
    ctx.textAlign = "left";
    MONTH_COL.forEach((col, i) => {
      ctx.fillText(shiftedMonths[i], gridStartX + col * step, gridStartY - cellPx * 1.5);
    });
  }

  // ── Grid ─────────────────────────────────────────────────
  const yFont = Math.max(Math.round(cellPx * 0.9), 7);
  const radius = cellPx * rounding;

  for (let yr = 0; yr < 90; yr++) {
    const cy = Math.round(gridStartY + yr * step);

    // year label every 5 years
    if (!gridOnly && yr % 5 === 0) {
      ctx.font = `500 ${yFont}px ${FONT}`;
      ctx.fillStyle = MUTED;
      ctx.textAlign = "right";
      ctx.fillText(`${yr}`, gridStartX - Math.round(gapPx * 2.5), cy + cellPx * 0.85);
    }

    for (let wk = 0; wk < 52; wk++) {
      const abs = yr * 52 + wk;
      const x = Math.round(gridStartX + wk * step);
      const col = getColor(abs);

      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(x, cy, cellPx, cellPx, radius);
      } else {
        ctx.rect(x, cy, cellPx, cellPx);
      }

      if (abs <= livedWeeks) {
        ctx.fillStyle = col || rgba(color.contrast, 0.45);
        ctx.fill();
      } else {
        ctx.fillStyle = FUTURE_F;
        ctx.fill();
        ctx.strokeStyle = FUTURE_S;
        ctx.lineWidth = Math.max(0.4, cellPx * 0.08);
        ctx.stroke();
      }
    }
  }

  // ── Legend ───────────────────────────────────────────────
  if (!gridOnly && showLegend) {
    const legTopY = Math.round(gridStartY + 90 * step + cellPx * 4);
    const legFont = Math.max(Math.round(cellPx * 0.9), 7);
    const swatchSz = Math.round(cellPx * 1.0);

    ctx.font = `500 ${legFont}px ${FONT}`;
    ctx.textAlign = "left";

    // Layout as a 4-column grid, bounded by gridW
    const cols = 4;
    const colWidth = Math.floor(gridW / cols);
    const rowHeight = cellPx * 2; // tighter vertical space

    const visiblePhases = phases.filter(ph => !ph.hidden);

    for (let i = 0; i < visiblePhases.length; i++) {
      const ph = visiblePhases[i];
      const r = Math.floor(i / cols);
      const c = i % cols;

      // Calculate X to align with the columns within the grid width limits
      const x = gridStartX + (c * colWidth);
      const y = legTopY + (r * rowHeight);

      ctx.fillStyle = ph.color;
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(x, y, swatchSz, swatchSz, swatchSz * 0.25);
      } else {
        ctx.rect(x, y, swatchSz, swatchSz);
      }
      ctx.fill();

      ctx.fillStyle = MUTED;
      ctx.fillText(ph.name, x + swatchSz + Math.round(cellPx * 0.8), y + swatchSz - Math.round(cellPx * 0.15));
    }
  }
}

// ─────────────────────────────────────────────────────────────
export default function LifeInWeeks() {
  const [birthday, setBirthday] = useState("1997-03-15");
  const [paletteName, setPaletteName] = useState("Heatmap");
  const [phases, setPhases] = useState(PALETTES.Heatmap);
  const [title, setTitle] = useState("My Life in Weeks");
  const [darkMode, setDarkMode] = useState(true);
  const [showLegend, setShowLegend] = useState(true);
  const [showTitle, setShowTitle] = useState(true);
  const [gridOnly, setGridOnly] = useState(false);
  const [rounding, setRounding] = useState(0.3);
  const [exportIdx, setExportIdx] = useState(1);
  const [previewMode, setPreviewMode] = useState(false);
  const [isDraggingRounding, setIsDraggingRounding] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showSupportPopup, setShowSupportPopup] = useState(false);
  const [pendingExportIdx, setPendingExportIdx] = useState(null);
  const previewRef = useRef(null);

  const redraw = useCallback(() => {
    if (!previewRef.current) return;
    // Twice the size on a dense screen, so the small print stays sharp.
    const density = window.devicePixelRatio > 1 ? 2 : 1;
    drawLifeGrid(previewRef.current, {
      birthday, phases, title, darkMode, showLegend, showTitle, gridOnly, rounding,
      cellPx: 8 * density, gapPx: 1.8 * density,
    });
  }, [birthday, phases, title, darkMode, showLegend, showTitle, gridOnly, rounding]);

  useEffect(() => { redraw(); }, [redraw]);

  // The whole app follows the poster's theme.
  useEffect(() => {
    const name = darkMode ? "dark" : "light";
    document.documentElement.dataset.theme = name;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme(name).color.background);
  }, [darkMode]);

  const handlePaletteChange = (e) => {
    const pName = e.target.value;
    setPaletteName(pName);
    setPhases(PALETTES[pName]);
  };

  const closeSupport = useCallback(() => setShowSupportPopup(false), []);

  const triggerExport = (idxOrEvent) => {
    const actualIdx = typeof idxOrEvent === 'number' ? idxOrEvent : exportIdx;
    setPendingExportIdx(actualIdx);
    setShowExportMenu(false);
    setShowSupportPopup(true);
  };

  const handlePhaseColorChange = (id, val) => {
    setPaletteName("Full Custom");
    setPhases(prev => prev.map(p => p.id === id ? { ...p, color: val } : p));
  };

  const updatePhase = (id, field, val) =>
    setPhases(prev => prev.map(p => p.id === id ? { ...p, [field]: val } : p));

  const executeExport = () => {
    try {
      if (pendingExportIdx === null) return;

      const preset = EXPORT_PRESETS[pendingExportIdx];
      const off = document.createElement("canvas");
      drawLifeGrid(off, {
        birthday, phases, title, darkMode, showLegend, showTitle, gridOnly, rounding,
        cellPx: preset.cellPx, gapPx: preset.gapPx,
      });
      off.toBlob(blob => {
        if (!blob) {
          alert("Export failed: Could not generate image file.");
          return;
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `life-in-weeks-${preset.label.replace(/\s+/g, "-").toLowerCase()}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);

        setShowSupportPopup(false);
        setPendingExportIdx(null);
      }, "image/png");
    } catch (err) {
      console.error(err);
      alert("Error generating export: " + err.message);
      setShowSupportPopup(false);
      setPendingExportIdx(null);
    }
  };

  const layout = gridOnly ? "clean" : showTitle && showLegend ? "full" : !showTitle && !showLegend ? "data" : null;
  const setLayout = (name) => {
    setGridOnly(name === "clean");
    setShowTitle(name === "full");
    setShowLegend(name === "full");
  };

  return (
    <div className={`app ${previewMode ? "is-preview" : ""}`}>
      <Nav title="Life in Weeks Poster Generator" siteUrl={SITE_URL} repoUrl={REPO_URL} />

      {/* ── Controls ───────────────────────────────────────── */}
      <aside className="controls panel" aria-label="Poster settings">
        <div className="controls-scroll">
          <Group>
            <div className="stack">
              <label>
                <span className="group-title label">Poster title</span>
                <input className="field" value={title} onChange={e => setTitle(e.target.value)} disabled={gridOnly || !showTitle} />
              </label>
              <label>
                <span className="group-title label">Birthday</span>
                <input className="field" type="date" value={birthday} onChange={e => setBirthday(e.target.value)} />
              </label>
            </div>
          </Group>

          <Group title="Display options">
            <Segmented label="Layout" options={[["clean", "Clean"], ["data", "Data"], ["full", "Full"]]} value={layout} onChange={setLayout} />
            <div className="layout-options">
              <Switch checked={showTitle} onChange={setShowTitle} disabled={gridOnly}>Show top title</Switch>
              <Switch checked={showLegend} onChange={setShowLegend} disabled={gridOnly}>Show legend</Switch>
              <Switch checked={gridOnly} onChange={setGridOnly}>Grid only mode</Switch>
            </div>
            <label>
              <span className="row"><span>Cell rounding</span><span className="value">{Math.round(rounding * 100)}%</span></span>
              <input
                className="slider"
                type="range" min="0" max="0.5" step="0.01"
                style={{ "--fill": `${rounding * 200}%` }}
                value={rounding} onChange={e => setRounding(parseFloat(e.target.value))}
                onMouseDown={() => setIsDraggingRounding(true)}
                onMouseUp={() => setIsDraggingRounding(false)}
                onTouchStart={() => setIsDraggingRounding(true)}
                onTouchEnd={() => setIsDraggingRounding(false)}
              />
            </label>
          </Group>

          <Group>
            <div className="group-head">
              <h2 className="group-title">Life phases</h2>
              <select className="field" aria-label="Palette" value={paletteName} onChange={handlePaletteChange}>
                {Object.keys(PALETTES).map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <ul className="phases">
              {phases.map(ph => (
                <li key={ph.id} className={`phase ${ph.hidden ? "is-hidden" : ""}`}>
                  <span className="phase-swatch" style={{ background: ph.color }}>
                    <input
                      type="color" value={ph.color} aria-label={`Color of ${ph.name}`}
                      onChange={e => handlePhaseColorChange(ph.id, e.target.value)}
                    />
                  </span>
                  <input
                    className="phase-name" value={ph.name} aria-label="Phase name"
                    onChange={e => updatePhase(ph.id, "name", e.target.value)}
                  />
                  <input
                    className="phase-age" type="number" min={0} max={89} value={ph.startAge} aria-label={`${ph.name}: first year`}
                    onChange={e => updatePhase(ph.id, "startAge", +e.target.value)}
                  />
                  <span aria-hidden="true">–</span>
                  <input
                    className="phase-age" type="number" min={1} max={90} value={ph.endAge} aria-label={`${ph.name}: last year`}
                    onChange={e => updatePhase(ph.id, "endAge", +e.target.value)}
                  />
                  <button
                    type="button" className="phase-eye"
                    onClick={() => updatePhase(ph.id, "hidden", !ph.hidden)}
                    title={ph.hidden ? "Show phase" : "Hide phase"}
                    aria-label={ph.hidden ? `Show ${ph.name}` : `Hide ${ph.name}`}
                  >
                    {ph.hidden ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button" className="btn btn-sm btn-block"
              onClick={() => setPhases(prev => [...prev, { id: Date.now(), name: "New Phase", startAge: 0, endAge: 5, color: "#94A3B8" }])}
            ><PlusIcon size={16} /> Add phase</button>
          </Group>

          <Group title="Export" className="desktop-only">
            <div className="sizes" role="group" aria-label="Export size">
              {EXPORT_PRESETS.map((p, i) => (
                <button key={p.label} type="button" className="size" aria-pressed={i === exportIdx} onClick={() => setExportIdx(i)}>{p.label}</button>
              ))}
            </div>
            <button type="button" className="btn btn-sm btn-solid btn-block" onClick={triggerExport}>
              <DownloadIcon size={16} /> Export PNG
            </button>
          </Group>
          <Credit siteUrl={SITE_URL} />
        </div>
      </aside>

      {/* ── Poster ─────────────────────────────────────────── */}
      <main className="stage">
        <canvas ref={previewRef} className="poster" role="img" aria-label={`Poster preview: ${title}`} />

        {isDraggingRounding && (
          <div className="rounding panel" aria-hidden="true">
            <div className="rounding-cell" style={{ background: phases[0]?.color, borderRadius: 120 * rounding }} />
            <p className="stat-value">{Math.round(rounding * 100)}% rounding</p>
            <p className="hint">Preview of cell border radius as it will appear on the final poster</p>
          </div>
        )}

        <div className="actions">
          <button
            type="button" className="icon-btn" aria-pressed={previewMode}
            onClick={() => setPreviewMode(!previewMode)}
            title={previewMode ? "Exit preview" : "Enter preview"} aria-label="Preview without controls"
          ><EyeIcon /></button>
          <button
            type="button" className="icon-btn"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"} aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >{darkMode ? <SunIcon /> : <MoonIcon />}</button>

          <div className="export-mobile">
            <button
              type="button" className="icon-btn" aria-haspopup="menu" aria-expanded={showExportMenu}
              onClick={() => setShowExportMenu(!showExportMenu)}
              title="Export PNG" aria-label="Export PNG"
            ><DownloadIcon /></button>
            {showExportMenu && (
              <>
                <div className="menu-away" onClick={() => setShowExportMenu(false)} />
                <div className="menu" role="menu">
                  {EXPORT_PRESETS.map((p, i) => (
                    <button key={p.label} type="button" role="menuitem" onClick={() => triggerExport(i)}>{p.label}</button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      {showSupportPopup && (
        <Dialog
          title="Support my work"
          copy="If you found this tool useful and want to support its continued development, consider buying me a coffee!"
          onClose={closeSupport}
        >
          <button type="button" className="btn" onClick={executeExport}>Just download</button>
          <a className="btn btn-solid" href="https://buymeacoffee.com/julianhilgemann" target="_blank" rel="noopener noreferrer" onClick={executeExport}>
            <CupIcon /> Buy me a coffee
          </a>
        </Dialog>
      )}
    </div>
  );
}
