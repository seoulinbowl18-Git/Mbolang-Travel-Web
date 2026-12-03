// Generates tidy SVG placeholders for destinations and trip photos.
// Run: node scripts/generate-placeholders.mjs
// Replace the files in /public/images with real photos (same name or update
// the paths in /data) whenever they are ready.
import { mkdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const OUT = join(process.cwd(), "public", "images")
const INK = "#141414"
const PAPER = "#f7f3ee"
const RED = "#f2140c"
const FONT = "Anton, Impact, 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif"
const SANS = "'Inter Tight', 'Helvetica Neue', Arial, sans-serif"

mkdirSync(join(OUT, "destinasi"), { recursive: true })
mkdirSync(join(OUT, "trip"), { recursive: true })

const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">${body}</svg>`

/* ---------- landmarks, drawn in a 900 x 600 frame (ground at y=560) ---------- */
const landmarks = {
  sg: (c) => `
    <rect x="315" y="330" width="64" height="230" fill="${c}"/>
    <rect x="418" y="330" width="64" height="230" fill="${c}"/>
    <rect x="521" y="330" width="64" height="230" fill="${c}"/>
    <path d="M280 312 H640 Q660 312 668 324 L676 332 H280 Z" fill="${c}"/>
    <path d="M150 560 Q170 500 230 496 L240 560 Z" fill="${c}" opacity=".7"/>`,
  my: (c) =>
    [380, 520]
      .map(
        (x) => `
    <rect x="${x - 32}" y="370" width="64" height="190" fill="${c}"/>
    <rect x="${x - 24}" y="326" width="48" height="44" fill="${c}"/>
    <rect x="${x - 16}" y="292" width="32" height="34" fill="${c}"/>
    <rect x="${x - 9}" y="262" width="18" height="30" fill="${c}"/>
    <rect x="${x - 2}" y="210" width="4" height="52" fill="${c}"/>`,
      )
      .join("") + `<rect x="410" y="430" width="80" height="12" fill="${c}"/>`,
  jp: (c) => `
    <circle cx="660" cy="330" r="62" fill="${RED}"/>
    <path d="M120 560 L450 296 L780 560 Z" fill="${c}"/>
    <path d="M386 347 L450 296 L514 347 L492 340 L472 356 L450 338 L428 356 L408 340 Z" fill="${PAPER}"/>`,
  kr: (c) => `
    <path d="M200 420 Q450 360 700 420 L668 446 Q450 398 232 446 Z" fill="${c}"/>
    <path d="M290 360 Q450 320 610 360 L590 380 Q450 348 310 380 Z" fill="${c}"/>
    <rect x="320" y="380" width="260" height="40" fill="${c}" opacity=".8"/>
    <rect x="260" y="446" width="380" height="16" fill="${c}"/>
    ${[280, 360, 440, 520, 600].map((x) => `<rect x="${x}" y="462" width="18" height="98" fill="${c}"/>`).join("")}`,
  th: (c) => `
    <rect x="340" y="532" width="220" height="28" fill="${c}"/>
    <rect x="370" y="508" width="160" height="24" fill="${c}"/>
    <path d="M392 508 L392 460 Q392 398 450 380 Q508 398 508 460 L508 508 Z" fill="${c}"/>
    <path d="M436 384 L450 220 L464 384 Z" fill="${c}"/>
    <path d="M180 560 L180 470 Q180 440 205 430 Q230 440 230 470 L230 560 Z" fill="${c}" opacity=".7"/>
    <path d="M670 560 L670 470 Q670 440 695 430 Q720 440 720 470 L720 560 Z" fill="${c}" opacity=".7"/>`,
  vn: (c) => `
    <path d="M90 560 Q110 380 190 360 Q260 380 270 560 Z" fill="${c}" opacity=".75"/>
    <path d="M240 560 Q250 300 340 280 Q430 300 440 560 Z" fill="${c}"/>
    <path d="M600 560 Q610 340 690 320 Q770 340 790 560 Z" fill="${c}" opacity=".85"/>
    <path d="M470 520 H610 L590 548 H492 Z" fill="${c}"/>
    <path d="M500 520 L520 430 L556 520 Z" fill="${PAPER}" opacity=".9"/>
    <path d="M556 520 L570 450 L596 520 Z" fill="${PAPER}" opacity=".75"/>`,
  tr: (c) => `
    <path d="M330 560 V470 Q330 380 450 360 Q570 380 570 470 V560 Z" fill="${c}"/>
    <path d="M260 560 V500 Q260 450 310 440 Q360 450 360 500 V560 Z" fill="${c}" opacity=".85"/>
    <path d="M540 560 V500 Q540 450 590 440 Q640 450 640 500 V560 Z" fill="${c}" opacity=".85"/>
    <rect x="446" y="330" width="8" height="32" fill="${c}"/>
    ${[200, 692].map((x) => `<rect x="${x}" y="300" width="16" height="260" fill="${c}"/><path d="M${x - 4} 300 L${x + 8} 240 L${x + 20} 300 Z" fill="${c}"/><rect x="${x - 6}" y="380" width="28" height="8" fill="${c}"/>`).join("")}`,
  fr: (c) => `
    <path d="M450 210 L462 300 L478 380 L520 470 L560 560 H504 Q450 470 396 560 H340 L380 470 L422 380 L438 300 Z" fill="${c}"/>
    <rect x="404" y="372" width="92" height="12" fill="${c}"/>
    <rect x="370" y="462" width="160" height="14" fill="${c}"/>
    <rect x="447" y="186" width="6" height="26" fill="${c}"/>`,
  es: (c) => `
    ${[
      [330, 300],
      [380, 250],
      [430, 220],
      [480, 230],
      [530, 270],
      [580, 320],
    ]
      .map(([x, top]) => `<path d="M${x - 20} 560 V${top + 90} Q${x - 20} ${top + 40} ${x} ${top} Q${x + 20} ${top + 40} ${x + 20} ${top + 90} V560 Z" fill="${c}"/>`)
      .join("")}
    <rect x="300" y="470" width="310" height="90" fill="${c}"/>
    <path d="M430 560 V510 Q455 480 480 510 V560 Z" fill="#f7f3ee" opacity=".25"/>`,
}

/* ---------- destination posters, editorial split ---------- */
const destinations = [
  { file: "singapura", name: "Singapura", mark: "sg", sky: RED, sun: "#ffb36b", ink: INK },
  { file: "malaysia", name: "Malaysia", mark: "my", sky: "#0f3d2e", sun: "#f2c14e", ink: "#06150f" },
  { file: "jepang", name: "Jepang", mark: "jp", sky: "#ece4d8", sun: RED, ink: INK },
  { file: "korea-selatan", name: "Korea", mark: "kr", sky: "#1d3a8a", sun: "#f3a6b5", ink: "#0a1433" },
  { file: "thailand", name: "Thailand", mark: "th", sky: "#e8a317", sun: "#fff1c9", ink: "#3a1a00" },
  { file: "vietnam", name: "Vietnam", mark: "vn", sky: "#0e6b6b", sun: "#ffd27a", ink: "#032626" },
  { file: "turki", name: "Turki", mark: "tr", sky: "#5b2a86", sun: "#ffb36b", ink: "#1e0a2e" },
  { file: "prancis", name: "Paris", mark: "fr", sky: "#9cc3e6", sun: "#f3a6b5", ink: INK },
  { file: "spanyol", name: "Spanyol", mark: "es", sky: "#d9480f", sun: "#ffd27a", ink: "#2b0d00" },
]

destinations.forEach((d, i) => {
  const body = `
    <rect width="900" height="600" fill="${d.sky}"/>
    ${d.mark === "jp" ? "" : `<circle cx="650" cy="330" r="70" fill="${d.sun}" opacity=".9"/>`}
    ${landmarks[d.mark](d.ink)}
    <rect y="560" width="900" height="40" fill="${d.ink}"/>
    <rect width="900" height="236" fill="${PAPER}"/>
    <g font-family="${SANS}" font-size="15" font-weight="700" fill="${INK}" letter-spacing="1">
      <text x="36" y="38">MBOLANG</text>
      <text x="864" y="38" text-anchor="end">PAKET · CERITA · KONTAK</text>
    </g>
    <text x="34" y="214" font-family="${FONT}" font-size="168" font-weight="700" fill="${INK}" textLength="832" lengthAdjust="spacingAndGlyphs">${d.name.toUpperCase()}</text>
    <g font-family="${SANS}" font-size="15" font-weight="700" fill="${PAPER}" letter-spacing="1">
      <text x="36" y="586">MBOLANG TOUR &amp; TRAVEL</text>
      <text x="864" y="586" text-anchor="end">0${i + 1}</text>
    </g>`
  writeFileSync(join(OUT, "destinasi", d.file + ".svg"), svg(900, 600, body))
})

/* ---------- trip moments: people silhouettes, food, street ---------- */
const person = (x, base, s, c) =>
  `<circle cx="${x}" cy="${base - 150 * s}" r="${26 * s}" fill="${c}"/><path d="M${x - 44 * s} ${base} Q${x - 46 * s} ${base - 110 * s} ${x} ${base - 116 * s} Q${x + 46 * s} ${base - 110 * s} ${x + 44 * s} ${base} Z" fill="${c}"/>`

const scenes = {
  group: (w, h, c, accent) => {
    const n = 6
    const people = Array.from({ length: n }, (_, k) => {
      const x = w * 0.14 + (k * w * 0.72) / (n - 1)
      const s = (h / 600) * (k % 2 ? 0.95 : 1.08)
      return person(x, h - 30, s, c)
    }).join("")
    return `<circle cx="${w * 0.72}" cy="${h * 0.3}" r="${Math.min(w, h) * 0.12}" fill="${accent}"/>${people}`
  },
  food: (w, h, c, accent) => {
    const cx = w / 2
    const cy = h * 0.6
    return `<ellipse cx="${cx}" cy="${cy}" rx="${w * 0.42}" ry="${h * 0.22}" fill="${c}"/>
      ${[-0.22, 0, 0.22].map((o, k) => `<ellipse cx="${cx + o * w}" cy="${cy - (k === 1 ? 0.04 : 0) * h}" rx="${w * 0.09}" ry="${h * 0.06}" fill="${accent}"/><ellipse cx="${cx + o * w}" cy="${cy - (k === 1 ? 0.04 : 0) * h - h * 0.012}" rx="${w * 0.06}" ry="${h * 0.035}" fill="${PAPER}" opacity=".85"/>`).join("")}
      <rect x="${cx + w * 0.3}" y="${h * 0.3}" width="${w * 0.012}" height="${h * 0.24}" fill="${accent}" transform="rotate(14 ${cx + w * 0.3} ${h * 0.3})"/>
      <rect x="${cx + w * 0.33}" y="${h * 0.3}" width="${w * 0.012}" height="${h * 0.24}" fill="${accent}" transform="rotate(14 ${cx + w * 0.33} ${h * 0.3})"/>`
  },
  street: (w, h, c, accent) => {
    const blocks = [0.05, 0.22, 0.39, 0.62, 0.8]
      .map((x, k) => `<rect x="${x * w}" y="${h * (0.25 + (k % 3) * 0.08)}" width="${w * 0.15}" height="${h}" fill="${c}"/>`)
      .join("")
    const lanterns = Array.from({ length: 7 }, (_, k) => `<ellipse cx="${w * (0.12 + k * 0.125)}" cy="${h * 0.2 + (k % 2) * 10}" rx="${w * 0.022}" ry="${w * 0.03}" fill="${accent}"/>`).join("")
    return `${blocks}<path d="M0 ${h * 0.16} Q${w / 2} ${h * 0.28} ${w} ${h * 0.16}" stroke="${c}" stroke-width="3" fill="none"/>${lanterns}`
  },
  airport: (w, h, c, accent) =>
    `<circle cx="${w * 0.25}" cy="${h * 0.35}" r="${Math.min(w, h) * 0.13}" fill="${accent}"/>
     <g transform="translate(${w * 0.55} ${h * 0.42}) rotate(-14) scale(${w / 900})">
       <path d="M-230 0 Q-230 -26 -190 -26 L180 -26 Q240 -20 250 0 Q240 20 180 26 L-190 26 Q-230 26 -230 0 Z" fill="${c}"/>
       <path d="M-40 -20 L60 -170 L100 -170 L50 -20 Z" fill="${c}"/><path d="M-40 20 L60 170 L100 170 L50 20 Z" fill="${c}"/>
       <path d="M-200 -20 L-170 -100 L-140 -100 L-150 -20 Z" fill="${c}"/>
     </g>
     <rect y="${h * 0.86}" width="${w}" height="${h * 0.14}" fill="${c}"/>`,
}

const trips = [
  // [file, w, h, scene, bg, ink, accent, caption]
  ["portrait", 480, 600, "group", RED, INK, "#ffb36b", "Peserta Trip Perdana"],
  ["changi-berangkat", 900, 600, "airport", "#1d3a8a", "#0a1433", "#f3a6b5", "Hari 1 · Mendarat di Changi"],
  ["merlion-grup", 900, 600, "group", RED, INK, "#ffb36b", "Foto Grup · Merlion Park"],
  ["gardens-by-the-bay", 600, 750, "group", "#0f3d2e", "#06150f", "#f2c14e", "Gardens by the Bay"],
  ["makan-jalan-alor", 900, 600, "food", "#3a1a00", "#1c0d00", "#e8a317", "Makan Malam · Jalan Alor"],
  ["petronas-malam", 600, 750, "group", "#141414", "#000000", "#f2140c", "KLCC Malam Hari"],
  ["batu-caves", 900, 600, "group", "#e8a317", "#3a1a00", "#fff1c9", "Batu Caves"],
  ["chinatown-sg", 900, 600, "street", "#0e6b6b", "#032626", "#f2140c", "Chinatown Singapura"],
  ["sarapan-kopitiam", 750, 750, "food", "#ece4d8", "#141414", RED, "Sarapan Kopitiam"],
  ["pulang-bareng", 900, 600, "airport", RED, INK, "#ffd27a", "Hari 5 · Pulang Bareng"],
]

// pick dark or light caption text from the background's brightness
const isLight = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 160
}

trips.forEach(([file, w, h, scene, bg, ink, accent, caption]) => {
  const fs = Math.round(Math.min(w, h) * 0.034)
  const body = `
    <rect width="${w}" height="${h}" fill="${bg}"/>
    ${scenes[scene](w, h, ink, accent)}
    <rect x="${w * 0.04}" y="${h * 0.045}" width="${fs * 15}" height="${fs * 2}" fill="${PAPER}"/>
    <text x="${w * 0.04 + fs * 0.7}" y="${h * 0.045 + fs * 1.38}" font-family="${SANS}" font-size="${fs}" font-weight="700" fill="${INK}" letter-spacing="1">FOTO PLACEHOLDER</text>
    <text x="${w * 0.04}" y="${h * 0.045 + fs * 4.4}" font-family="${FONT}" font-size="${fs * 2}" fill="${isLight(bg) ? INK : PAPER}">${caption.toUpperCase()}</text>`
  writeFileSync(join(OUT, "trip", file + ".svg"), svg(w, h, body))
})

console.log("Placeholders written to public/images")
