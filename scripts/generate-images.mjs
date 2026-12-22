/**
 * Projenin bütün görsellerini üretir (npm run images).
 * Hazır fotoğraf veya logo kullanılmaz; çizimlerin tamamı bu dosyadaki şekillerden oluşur.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'public', 'images')
const data = name => JSON.parse(readFileSync(join(root, 'server-api', 'src', 'data', `${name}.json`), 'utf8'))

let count = 0
function save(path, svg) {
  const file = join(publicDir, path)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, svg.replace(/\n\s*/g, '') + '\n')
  count++
}

// [ana renk, gölge, vurgu]
const TONES = {
  black: ['#26282c', '#121316', '#4a4d53'],
  white: ['#f7f8f9', '#c9ccd1', '#ffffff'],
  graphite: ['#6b7078', '#474b52', '#8f949c'],
  silver: ['#c3c8ce', '#8e949c', '#eceff2'],
  red: ['#b3202a', '#7a1219', '#dc4a52'],
  blue: ['#2b4f8f', '#19325f', '#4f78c0'],
  sand: ['#c7b18d', '#9a855f', '#e2d2b5'],
  glass: ['#cfe0e8', '#9db8c4', '#f0f8fb']
}

/** 400x300 alanda ürün çizimleri. m: ana, s: gölge, h: vurgu rengi */
const ART = {
  charger: (m, s, h) => `<rect x="150" y="50" width="100" height="170" rx="22" fill="${m}" stroke="${s}" stroke-width="2"/><rect x="196" y="70" width="8" height="70" rx="4" fill="#2F5FD8"/><path d="M200 220c0 50 80 40 80-10v-60" fill="none" stroke="${s}" stroke-width="11" stroke-linecap="round"/><rect x="266" y="112" width="28" height="48" rx="9" fill="${h}" stroke="${s}" stroke-width="2"/>`,
  cable: (m, s, h) => `<ellipse cx="200" cy="155" rx="92" ry="76" fill="none" stroke="${m}" stroke-width="15"/><ellipse cx="200" cy="155" rx="70" ry="56" fill="none" stroke="${s}" stroke-width="13"/><path d="M285 185q28 26 18 48" fill="none" stroke="${m}" stroke-width="15" stroke-linecap="round"/><rect x="284" y="222" width="38" height="34" rx="9" fill="${h}"/><rect x="92" y="82" width="42" height="30" rx="8" fill="${h}"/>`,
  adapter: (m, s, h) => `<rect x="130" y="95" width="100" height="110" rx="20" fill="${m}" stroke="${s}" stroke-width="2"/><rect x="230" y="118" width="46" height="64" rx="12" fill="${s}"/><circle cx="180" cy="135" r="13" fill="${h}"/><circle cx="160" cy="170" r="9" fill="${h}"/><circle cx="200" cy="170" r="9" fill="${h}"/>`,
  organizer: (m, s, h) => `<path d="M95 130h210l-16 95H111z" fill="${m}"/><path d="M95 130h210l12-32H83z" fill="${s}"/><path d="M165 130l4 95M235 130l-4 95" stroke="${h}" stroke-width="3"/>`,
  pedestal: (m, s, h) => `<rect x="172" y="50" width="56" height="180" rx="6" fill="${m}"/><rect x="140" y="230" width="120" height="14" rx="4" fill="${s}"/><rect x="156" y="66" width="88" height="80" rx="16" fill="#f4f5f6" stroke="${h}" stroke-width="2"/><rect x="197" y="80" width="6" height="36" rx="3" fill="#2F5FD8"/>`,
  bag: (m, s, h) => `<path d="M150 120c0-60 100-60 100 0" fill="none" stroke="${s}" stroke-width="10"/><rect x="90" y="115" width="220" height="120" rx="24" fill="${m}"/><path d="M90 160h220" stroke="${s}" stroke-width="4"/><rect x="180" y="150" width="40" height="20" rx="5" fill="${h}"/>`,
  backpack: (m, s, h) => `<path d="M170 72c0-34 60-34 60 0" fill="none" stroke="${s}" stroke-width="9"/><rect x="130" y="65" width="140" height="180" rx="42" fill="${m}"/><rect x="148" y="155" width="104" height="70" rx="16" fill="${s}"/><path d="M148 178h104" stroke="${h}" stroke-width="3"/>`,
  mat: (m, s, h) => `<path d="M80 90l100-10 10 130-95 14z" fill="${m}" stroke="${h}" stroke-width="4"/><path d="M220 80l100 10-15 134-95-14z" fill="${m}" stroke="${h}" stroke-width="4"/><g stroke="${s}" stroke-width="4">${[0, 1, 2, 3, 4].map(i => `<path d="M${98 + i * 2} ${112 + i * 20}l76-7M${228 - i * 1} ${105 + i * 20}l${78 - i * 2} 7"/>`).join('')}</g>`,
  liner: (m, s, h) => `<path d="M85 105l230 0 25 110-280 0z" fill="${m}"/><path d="M85 105l230 0 10-18-250 0z" fill="${h}"/><path d="M60 215h280v16H60z" fill="${s}"/><g stroke="${s}" stroke-width="4"><path d="M110 125h180M103 150h194M96 175h208"/></g>`,
  sunshade: (m, s, h) => `<path d="M70 110q130-60 260 0l-22 110q-108-34-216 0z" fill="${m}" stroke="${s}" stroke-width="6"/><path d="M200 81v122M135 90l-10 118M265 90l10 118" stroke="${h}" stroke-width="2" stroke-dasharray="5 5"/>`,
  cover: (m, s, h) => `<path d="M50 215q0-52 62-62 40-62 104-62 66 0 92 58 46 8 46 66z" fill="${m}"/><path d="M112 153q100 26 196-4M80 215q30-40 32-62M310 215q4-40-2-66" fill="none" stroke="${s}" stroke-width="4"/><path d="M216 91q8 60-10 124" fill="none" stroke="${h}" stroke-width="3"/>`,
  flap: (m, s, h) => `${[90, 165, 240].map(x => `<path d="M${x} 80q50-6 60 10l-6 130q-30 10-52-2z" fill="${m}" stroke="${s}" stroke-width="3"/><circle cx="${x + 28}" cy="104" r="5" fill="${h}"/>`).join('')}`,
  sill: (m, s, h) => `<path d="M60 130l280-22v26L60 158z" fill="${m}" stroke="${s}" stroke-width="2"/><path d="M60 190l280-22v26L60 218z" fill="${m}" stroke="${s}" stroke-width="2"/><path d="M80 141l240-19M80 201l240-19" stroke="${h}" stroke-width="4"/>`,
  wheel: (m, s, h) => `<circle cx="200" cy="150" r="102" fill="#17181b"/><circle cx="200" cy="150" r="76" fill="${s}"/><circle cx="200" cy="150" r="70" fill="#2b2d31"/>${[0, 72, 144, 216, 288].map(a => `<path d="M190 150l-14-66q24-10 48 0l-14 66z" fill="${m}" stroke="${h}" stroke-width="1.5" transform="rotate(${a} 200 150)"/>`).join('')}<circle cx="200" cy="150" r="17" fill="${h}"/>`,
  phonepad: (m, s, h) => `<rect x="80" y="100" width="240" height="120" rx="20" fill="${m}"/><rect x="104" y="84" width="84" height="122" rx="12" fill="${s}" stroke="${h}" stroke-width="3"/><rect x="212" y="84" width="84" height="122" rx="12" fill="${s}" stroke="${h}" stroke-width="3"/><path d="M148 130l-10 20h16l-10 20M256 130l-10 20h16l-10 20" fill="none" stroke="#2F5FD8" stroke-width="4"/>`,
  rack: (m, s, h) => `<path d="M60 205q140-60 280 0" fill="none" stroke="${h}" stroke-width="4"/><path d="M75 120l240-14M95 165l230-14" stroke="${m}" stroke-width="14" stroke-linecap="round"/><path d="M100 120v60M300 108v66" stroke="${s}" stroke-width="12"/>`,
  spoiler: (m, s, h) => `<path d="M60 170q140-60 280 0l-10 20q-130-48-260 0z" fill="${m}"/><path d="M72 172q128-50 256 0" fill="none" stroke="${h}" stroke-width="3"/><path d="M80 186q120-40 240 0" fill="none" stroke="${s}" stroke-width="3" stroke-dasharray="6 4"/>`,
  screen: (m, s, h) => `<rect x="80" y="75" width="240" height="150" rx="12" fill="${m}"/><rect x="90" y="85" width="220" height="130" rx="6" fill="#dfe7f5"/><path d="M90 175l70-40 50 26 60-46 40 26v68a6 6 0 0 1-6 6H96a6 6 0 0 1-6-6z" fill="#9db6e8"/><path d="M250 85l-60 130" stroke="${h}" stroke-width="3" opacity=".5"/><rect x="186" y="225" width="28" height="16" fill="${s}"/>`,
  petliner: (m, s, h) => `<path d="M90 80h220v90l20 60H70l20-60z" fill="${m}"/><path d="M90 170h220" stroke="${s}" stroke-width="5"/><g fill="${h}"><ellipse cx="200" cy="140" rx="17" ry="14"/><circle cx="178" cy="120" r="7"/><circle cx="193" cy="110" r="7"/><circle cx="209" cy="110" r="7"/><circle cx="223" cy="120" r="7"/></g>`,
  hitch: (m, s, h) => `<path d="M70 170h170v34H70z" fill="${m}"/><path d="M240 187h40v-44" fill="none" stroke="${s}" stroke-width="22" stroke-linejoin="round"/><circle cx="280" cy="118" r="26" fill="${h}"/><circle cx="110" cy="187" r="8" fill="${s}"/><circle cx="160" cy="187" r="8" fill="${s}"/>`,
  bed: (m, s, h) => `<rect x="70" y="130" width="260" height="80" rx="26" fill="${m}"/><rect x="82" y="108" width="80" height="44" rx="18" fill="${h}"/><path d="M130 160v48M190 134v74M250 134v74" stroke="${s}" stroke-width="4"/>`,
  tent: (m, s, h) => `<path d="M200 60L330 200H70z" fill="${m}"/><path d="M200 60l44 140h-88z" fill="${s}"/><path d="M50 200h300v26H50z" fill="#8e949c"/><path d="M200 60L330 200" stroke="${h}" stroke-width="4"/>`,
  lightbar: (m, s, h) => `<rect x="50" y="130" width="300" height="38" rx="10" fill="#26282c"/><rect x="62" y="140" width="276" height="18" rx="6" fill="${h}"/><path d="M62 168l-26 60h328l-26-60z" fill="#ffe9a8" opacity=".45"/><path d="M90 168v18M310 168v18" stroke="${s}" stroke-width="8"/>`,
  cooler: (m, s, h) => `<rect x="70" y="110" width="260" height="110" rx="8" fill="${m}"/><rect x="60" y="94" width="280" height="22" rx="6" fill="${s}"/><circle cx="130" cy="88" r="18" fill="none" stroke="#26282c" stroke-width="5"/><circle cx="185" cy="88" r="18" fill="none" stroke="#26282c" stroke-width="5"/><path d="M200 116v104" stroke="${s}" stroke-width="3"/><rect x="225" y="140" width="80" height="8" rx="4" fill="${h}"/>`,
  toycar: (m, s, h) => `<g transform="translate(40 85) scale(.4)">${carShape('sedan', m, s, h)}</g>`,
  hoodie: (m, s, h) => `<path d="M150 70q50 34 100 0l62 34-18 72-30-10v80H136v-80l-30 10-18-72z" fill="${m}" stroke="${s}" stroke-width="2"/><path d="M150 70q8-34 50-34t50 34q-50 44-100 0z" fill="${s}"/><path d="M160 190h80l12 40H148z" fill="${s}" opacity=".6"/><path d="M186 92v38M214 92v38" stroke="${h}" stroke-width="4"/>`,
  tshirt: (m, s, h) => `<path d="M155 65q45 30 90 0l68 34-24 58-30-12v98H141v-98l-30 12-24-58z" fill="${m}" stroke="${s}" stroke-width="2"/><path d="M155 65q45 44 90 0" fill="none" stroke="${s}" stroke-width="7"/><rect x="172" y="124" width="56" height="6" rx="3" fill="${h}"/>`,
  longsleeve: (m, s, h) => `<path d="M155 65q45 30 90 0l44 24 38 130-28 8-40-94v110H141V133l-40 94-28-8 38-130z" fill="${m}" stroke="${s}" stroke-width="2"/><path d="M155 65q45 44 90 0" fill="none" stroke="${s}" stroke-width="7"/><path d="M180 120h40" stroke="${h}" stroke-width="5"/>`,
  jacket: (m, s, h) => `<path d="M155 60h90l56 38 20 118-30 6-32-80v102H141V142l-32 80-30-6 20-118z" fill="${m}" stroke="${s}" stroke-width="2"/><path d="M200 60v184" stroke="${h}" stroke-width="4"/><path d="M155 60l45 36 45-36-8-14h-74z" fill="${s}"/><path d="M141 176h118M141 210h118" stroke="${s}" stroke-width="3"/>`,
  beanie: (m, s, h) => `<path d="M110 180q0-110 90-110t90 110z" fill="${m}"/><rect x="100" y="172" width="200" height="50" rx="14" fill="${s}"/><path d="M155 90v82M200 72v100M245 90v82" stroke="${h}" stroke-width="3" opacity=".6"/>`,
  cap: (m, s, h) => `<path d="M100 180q0-94 90-94t90 94z" fill="${m}"/><path d="M190 176q110-14 150 28-70 6-150-6z" fill="${s}"/><path d="M190 86v90" stroke="${h}" stroke-width="3"/><circle cx="190" cy="86" r="6" fill="${h}"/>`,
  socks: (m, s, h) => `${[100, 200].map(x => `<path d="M${x} 65h50v90q46 24 40 50t-50 20q-40-6-40-40z" fill="${m}" stroke="${s}" stroke-width="2"/><path d="M${x} 80h50M${x} 92h50" stroke="${h}" stroke-width="5"/>`).join('')}`,
  bottle: (m, s, h) => `<path d="M160 90l12-18h56l12 18v140l-10 12h-60l-10-12z" fill="${m}"/><path d="M160 90l12-18h56l12 18z" fill="${h}"/><path d="M214 90v152" stroke="${s}" stroke-width="6"/><rect x="178" y="46" width="44" height="26" rx="4" fill="#26282c"/>`,
  mug: (m, s, h) => `<path d="M130 85h130v120q0 30-30 30h-70q-30 0-30-30z" fill="${m}" stroke="${s}" stroke-width="2"/><path d="M260 115q52 0 46 42t-50 40" fill="none" stroke="${m}" stroke-width="15"/><ellipse cx="195" cy="85" rx="65" ry="12" fill="${s}"/><rect x="172" y="150" width="46" height="6" rx="3" fill="${h}"/>`,
  desktopcharger: (m, s, h) => `<path d="M165 60h70l12 170h-94z" fill="${m}" stroke="${s}" stroke-width="2"/><path d="M182 82h36l6 90h-48z" fill="#26282c"/><rect x="135" y="230" width="130" height="14" rx="6" fill="${s}"/><path d="M200 182v24" stroke="${h}" stroke-width="6"/>`,
  powerbank: (m, s, h) => `<rect x="130" y="60" width="140" height="180" rx="26" fill="${m}" stroke="${s}" stroke-width="3"/><path d="M206 100l-28 56h24l-8 44 32-60h-24z" fill="#2F5FD8"/><g fill="${h}"><circle cx="180" cy="220" r="4"/><circle cx="194" cy="220" r="4"/><circle cx="208" cy="220" r="4"/></g>`,
  decanter: (m, s, h) => `<path d="M182 50h36v62q0 18 34 50 26 26 12 58-8 20-30 20h-68q-22 0-30-20-14-32 12-58 34-32 34-50z" fill="${m}" stroke="${s}" stroke-width="4"/><path d="M146 196q54-16 108 0-2 38-22 38h-64q-20 0-22-38z" fill="#7a1a2c" opacity=".7"/><path d="M194 58v50" stroke="${h}" stroke-width="5"/>`,
  band: (m, s, h) => `<ellipse cx="200" cy="150" rx="100" ry="68" fill="none" stroke="${m}" stroke-width="28"/><ellipse cx="200" cy="150" rx="86" ry="54" fill="none" stroke="${s}" stroke-width="4"/><rect x="172" y="198" width="56" height="34" rx="12" fill="${h}"/>`,
  umbrella: (m, s, h) => `<path d="M80 150q10-90 120-90t120 90q-20-18-40 0-20-18-40 0-20-18-40 0-20-18-40 0-20-18-40 0-20-18-40 0z" fill="${m}"/><path d="M200 60v170q0 20-20 20t-20-18" fill="none" stroke="${s}" stroke-width="8" stroke-linecap="round"/><path d="M200 60l-40 88M200 60l40 88" stroke="${h}" stroke-width="2"/>`,
  keychain: (m, s, h) => `<circle cx="200" cy="85" r="32" fill="none" stroke="#8e949c" stroke-width="8"/><path d="M200 117v28" stroke="#8e949c" stroke-width="8"/><rect x="130" y="145" width="140" height="76" rx="16" fill="${m}" stroke="${s}" stroke-width="3"/><path d="M150 195q14-26 50-26t50 26" fill="none" stroke="${h}" stroke-width="5"/>`,
  poster: (m, s, h) => `<rect x="125" y="40" width="150" height="215" fill="#fff" stroke="#c9ccd1" stroke-width="2"/><rect x="135" y="50" width="130" height="150" fill="${m}"/><path d="M145 170q50-50 110 0" fill="none" stroke="${h}" stroke-width="5"/><circle cx="165" cy="172" r="9" fill="${s}"/><circle cx="235" cy="172" r="9" fill="${s}"/><path d="M150 222h100M165 236h70" stroke="#8e949c" stroke-width="4"/>`,
  filter: (m, s, h) => `<rect x="85" y="80" width="230" height="140" rx="6" fill="${m}" stroke="${s}" stroke-width="6"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${102 + i * 16} 90v120" stroke="${s}" stroke-width="4"/>`).join('')}<path d="M85 100h230" stroke="${h}" stroke-width="3"/>`,
  wiper: (m, s, h) => `<path d="M70 200q130-90 260-90" fill="none" stroke="${m}" stroke-width="11" stroke-linecap="round"/><path d="M76 212q130-90 256-90" fill="none" stroke="${h}" stroke-width="3"/><path d="M190 140l40 90" stroke="${s}" stroke-width="11" stroke-linecap="round"/>`,
  lugnut: (m, s, h) => `${[[140, 120], [200, 100], [260, 120], [165, 185], [235, 185]].map(([x, y]) => `<path d="M${x - 24} ${y}l12-21h24l12 21-12 21h-24z" fill="${m}" stroke="${s}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="9" fill="${h}"/>`).join('')}`,
  paint: (m, s, h) => `<rect x="140" y="90" width="48" height="140" rx="10" fill="${m}"/><rect x="150" y="55" width="28" height="40" rx="6" fill="#26282c"/><rect x="214" y="90" width="48" height="140" rx="10" fill="#e9ebee" stroke="${s}" stroke-width="2"/><rect x="224" y="55" width="28" height="40" rx="6" fill="#26282c"/><rect x="150" y="130" width="28" height="40" fill="${h}"/>`,
  toolkit: (m, s, h) => `<path d="M165 100V76h70v24" fill="none" stroke="${s}" stroke-width="10"/><rect x="85" y="98" width="230" height="130" rx="14" fill="${m}"/><path d="M85 155h230" stroke="${s}" stroke-width="6"/><rect x="180" y="143" width="40" height="26" rx="5" fill="${h}"/>`,
  battery12: (m, s, h) => `<rect x="100" y="105" width="200" height="125" rx="10" fill="${m}"/><rect x="125" y="86" width="34" height="20" rx="4" fill="#b3202a"/><rect x="241" y="86" width="34" height="20" rx="4" fill="${s}"/><path d="M142 136v24M130 148h24M246 148h24" stroke="${h}" stroke-width="5"/>`,
  keycard: (m, s, h) => `<rect x="85" y="100" width="190" height="118" rx="12" fill="${s}" transform="rotate(-9 180 160)"/><rect x="120" y="95" width="190" height="118" rx="12" fill="${m}"/><rect x="190" y="150" width="50" height="6" rx="3" fill="${h}"/>`,
  keyfob: (m, s, h) => `<path d="M140 150q0-70 60-70t60 70-60 80-60-80z" fill="${m}" stroke="${s}" stroke-width="3"/><path d="M160 130q40-30 80 0M158 170h84" fill="none" stroke="${h}" stroke-width="4"/>`,
  battery: (m, s, h) => `<path d="M140 45h120v200H140z" fill="${m}"/><path d="M260 45l22 10v182l-22 8z" fill="${s}"/><path d="M140 45h120v200H140z" fill="none" stroke="${s}" stroke-width="2"/><rect x="152" y="60" width="4" height="60" rx="2" fill="#4cc38a"/><path d="M180 145h40" stroke="${h === '#ffffff' ? '#d6d9dd' : h}" stroke-width="5"/>`,
  gateway: (m, s, h) => `<rect x="145" y="55" width="110" height="180" rx="10" fill="${m}" stroke="${s}" stroke-width="3"/><rect x="165" y="78" width="70" height="44" rx="5" fill="#26282c"/><path d="M172 108l14-14 12 8 26-20" fill="none" stroke="#4cc38a" stroke-width="3"/><path d="M175 150h50M175 166h50M175 182h50" stroke="${s}" stroke-width="4"/>`,
  solar: (m, s, h) => `<path d="M110 70h210l-40 150H70z" fill="${m}" stroke="${s}" stroke-width="6"/><g stroke="${h}" stroke-width="2"><path d="M162 70l-40 150M215 70l-40 150M268 70l-40 150M100 108h210M90 145h210M80 182h210"/></g>`
}

/** 800x300 alanda, tekerlek merkezleri y=225 olan yandan görünüş. */
const CAR = {
  sedan: {
    body: 'M52 214q-8-46 40-58l118-22q92-62 190-62 104 0 176 64l106 18q56 10 62 40l2 28q0 12-14 12H66q-12 0-14-20z',
    glass: 'M236 134q74-46 160-47v47zM410 87q84 2 142 47H410z', front: 172, rear: 612
  },
  suv: {
    body: 'M54 212q-8-50 32-66 42-16 112-28Q292 42 408 40q122 0 208 46 56 26 110 40 18 6 22 34l2 52q0 12-14 12H68q-12 0-14-12z',
    glass: 'M224 119Q298 62 392 59v58zM406 59q104 0 182 42 20 11 30 17l-212-1z', front: 170, rear: 612
  },
  roadster: {
    body: 'M46 216q-4-36 44-48l150-26q76-48 156-48 92 0 170 46l128 14q48 8 54 36l2 26q0 12-14 12H62q-14 0-16-12z',
    glass: 'M262 142q62-34 130-35l-4 35zM404 107q70 4 128 35H402z', front: 168, rear: 622
  },
  truck: {
    body: 'M52 206l10-48 118-34L372 42l372 82-6 82q-2 14-16 14H68q-14 0-16-14z',
    glass: 'M216 122L368 58v64zM382 58l186 44-14 20H382z', front: 170, rear: 612
  }
}
function carShape(body, m, s, h) {
  const c = CAR[body]
  const wheel = x => `<circle cx="${x}" cy="225" r="47" fill="#111214"/><circle cx="${x}" cy="225" r="34" fill="#3a3d43"/>${[0, 72, 144, 216, 288].map(a => `<path d="M${x - 5} 225l-6-31h22l-6 31z" fill="#a9aeb6" transform="rotate(${a} ${x} 225)"/>`).join('')}<circle cx="${x}" cy="225" r="7" fill="#d9dce0"/>`
  const lamp = body === 'truck'
    ? '<path d="M58 164h36v18H54z" fill="#fff"/><path d="M738 150h12v36h-12z" fill="#e2323c"/>'
    : '<path d="M62 178q22-14 56-18-14 16-50 24z" fill="#fff" opacity=".95"/><path d="M744 178q-26-12-58-14 14 14 58 22z" fill="#e2323c"/>'
  return `<ellipse cx="392" cy="272" rx="350" ry="13" fill="#000" opacity=".22"/>
    <path d="${c.body}" fill="${m}" stroke="${s}" stroke-width="2.5"/>
    <path d="M58 212h${body === 'truck' ? 654 : 684}l-4 22q-2 6-10 6H70q-12 0-12-14z" fill="${s}" opacity=".75"/>
    <path d="${c.glass}" fill="#1b1e24"/>
    <path d="M100 ${body === 'truck' ? 170 : 172}q300-26 ${body === 'truck' ? 590 : 600} 0" fill="none" stroke="${h}" stroke-width="3" opacity=".7"/>
    <path d="M402 ${body === 'truck' ? 134 : 140}q6 50-4 84M560 146q-2 36-22 70" fill="none" stroke="${s}" stroke-width="2.5"/>
    <path d="M350 162h30M500 162h30" stroke="${s}" stroke-width="4" stroke-linecap="round"/>
    ${lamp}<circle cx="${c.front}" cy="225" r="54" fill="#0b0c0d"/><circle cx="${c.rear}" cy="225" r="54" fill="#0b0c0d"/>${wheel(c.front)}${wheel(c.rear)}`
}

const svg = (w, h, body, defs = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${defs ? `<defs>${defs}</defs>` : ''}${body}</svg>`
const gradient = (id, stops, vertical = true) => `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`

/* ---------- Ürün görselleri ---------- */
const wanted = new Set(data('products').flatMap(p => p.images))
for (const path of wanted) {
  const [, art, color, view] = path.match(/products\/([a-z0-9]+)-([a-z]+)(?:-(dark|detail))?\.svg$/)
  const draw = ART[art]
  if (!draw) throw new Error(`Çizim yok: ${art}`)
  const shape = draw(...TONES[color])
  const bg = view === 'dark' ? gradient('b', [[0, '#5d6470'], [1, '#2f343d']]) : gradient('b', [[0, '#f6f7f8'], [1, '#e6e8eb']])
  const zoom = view === 'detail' ? 'translate(-130 -90) scale(1.65)' : 'translate(0 0)'
  const shadow = view === 'detail' ? '' : `<ellipse cx="200" cy="262" rx="118" ry="9" fill="#000" opacity=".13"/>`
  save(path.replace('/images/', ''), svg(400, 300, `<rect width="400" height="300" fill="url(#b)"/>${shadow}<g transform="${zoom}">${shape}</g>`, bg))
}

/* ---------- Sahneler ---------- */
const SKIES = {
  day: { sky: [[0, '#4f86bd'], [0.6, '#a9cbe3'], [1, '#e8eef0']], far: '#7f9bb0', mid: '#5c7a83', near: '#46606a', road: '#3d4249' },
  dusk: { sky: [[0, '#1d2b4f'], [0.55, '#8a5a80'], [1, '#f0a577']], far: '#57486f', mid: '#3c3557', near: '#282740', road: '#1f2028' },
  sand: { sky: [[0, '#6b87a8'], [0.6, '#d9c3a5'], [1, '#f1dcb9']], far: '#b08d6c', mid: '#94714f', near: '#765739', road: '#4b4038' },
  night: { sky: [[0, '#0b1020'], [0.7, '#1c2a48'], [1, '#36507a']], far: '#1a2743', mid: '#141d33', near: '#0e1526', road: '#090c14' },
  snow: { sky: [[0, '#7fa3c4'], [0.6, '#cfdfea'], [1, '#f3f7fa']], far: '#b9cad8', mid: '#9db3c4', near: '#dfe8ee', road: '#8b98a4' }
}
function landscape(w, h, name) {
  const t = SKIES[name]
  const y = f => Math.round(h * f)
  const ridge = (base, amp, n, seed) => {
    let d = `M0 ${y(base)}`
    for (let i = 1; i <= n; i++) d += `L${Math.round((w / n) * i)} ${Math.round(h * (base - amp * Math.abs(Math.sin(i * seed))))}`
    return `${d}V${h}H0z`
  }
  return {
    defs: gradient('s', t.sky),
    body: `<rect width="${w}" height="${h}" fill="url(#s)"/>
      <path d="${ridge(0.6, 0.24, 9, 1.7)}" fill="${t.far}"/><path d="${ridge(0.66, 0.14, 13, 2.3)}" fill="${t.mid}"/>
      <path d="${ridge(0.72, 0.05, 17, 1.1)}" fill="${t.near}"/><rect y="${y(0.76)}" width="${w}" height="${h}" fill="${t.road}"/>
      <path d="M0 ${y(0.93)}h${w}" stroke="#fff" stroke-width="4" stroke-dasharray="90 60" opacity=".45"/>`
  }
}
function carScene(path, body, color, sky, { w = 1600, h = 900, scale = 1.05, cy = 0.86 } = {}) {
  const l = landscape(w, h, sky)
  const x = (w - 800 * scale) / 2
  save(path, svg(w, h, `${l.body}<g transform="translate(${x} ${h * cy - 272 * scale}) scale(${scale})">${carShape(body, ...TONES[color])}</g>`, l.defs))
}
function powerwallScene(path, w = 1600, h = 900) {
  const l = landscape(w, h, 'night')
  save(path, svg(w, h, `${l.body}<path d="M${w * 0.3} ${h * 0.4}L${w * 0.55} ${h * 0.2}L${w * 0.86} ${h * 0.4}z" fill="#20242c"/><rect x="${w * 0.33}" y="${h * 0.4}" width="${w * 0.5}" height="${h * 0.42}" fill="#d9d4c9"/>
    ${[0.38, 0.5].map(f => `<rect x="${w * f}" y="${h * 0.48}" width="${w * 0.08}" height="${h * 0.16}" fill="#ffd98a"/>`).join('')}
    <g transform="translate(${w * 0.55} ${h * 0.36}) scale(1.6)">${ART.battery(...TONES.white)}</g>`, l.defs))
}
function megapackScene(path, w = 1600, h = 900) {
  const l = landscape(w, h, 'sand')
  save(path, svg(w, h, `${l.body}${[0, 1, 2, 3].map(i => `<g transform="translate(${120 + i * 350} ${h * 0.5 + i * 12})"><rect width="320" height="250" fill="#f3f4f5" stroke="#b9bdc3" stroke-width="3"/>${[0, 1, 2, 3].map(j => `<rect x="${14 + j * 75}" y="18" width="66" height="214" fill="#e3e5e8" stroke="#c3c7cc" stroke-width="2"/>`).join('')}<rect y="250" width="320" height="16" fill="#6b7078"/></g>`).join('')}`, l.defs))
}

carScene('hero-model-y.svg', 'suv', 'blue', 'day', { w: 1920, h: 1000, scale: 1.2, cy: 0.88 })
carScene('hero-model-y-mobile.svg', 'suv', 'blue', 'day', { w: 900, h: 1400, scale: 0.88, cy: 0.84 })
for (const [name, w, h, k] of [['hero-shop', 1920, 1000, 3], ['hero-shop-mobile', 900, 1400, 3.2]]) {
  save(`${name}.svg`, svg(w, h, `<rect width="${w}" height="${h}" fill="url(#b)"/><rect width="${w * 0.32}" height="${h}" fill="#1d2026"/><g transform="translate(${w / 2 - 215 * k} ${h * 0.4 - 150 * k}) scale(${k})">${ART.charger(...TONES.white)}</g>`, gradient('b', [[0, '#aeb2b8'], [1, '#6d727a']], false)))
}
carScene('carousel-model-y.svg', 'suv', 'blue', 'sand', { cy: 0.74, scale: 1.1 })
carScene('carousel-model-3.svg', 'sedan', 'red', 'dusk', { cy: 0.74, scale: 1.1 })
carScene('carousel-roadster.svg', 'roadster', 'red', 'night', { cy: 0.74, scale: 1.1 })
powerwallScene('carousel-powerwall.svg')
megapackScene('carousel-megapack.svg')
carScene('promo-envanter.svg', 'sedan', 'graphite', 'day', { w: 700, h: 560, scale: 0.8 })
save('promo-shop.svg', svg(700, 560, `<rect width="700" height="560" fill="#dfe2e6"/><g transform="translate(-20 60) scale(1.1)">${ART.hoodie(...TONES.black)}</g><g transform="translate(300 180) scale(1.05)">${ART.bottle(...TONES.silver)}</g>`))

const VEHICLE_SKY = { 'model-y': 'day', 'model-3': 'dusk', 'model-s': 'night', 'model-x': 'snow', cybertruck: 'sand', roadster: 'dusk' }
for (const v of data('vehicles')) {
  if (v.kind === 'energy') {
    v.id === 'powerwall' ? powerwallScene(`scenes/${v.id}.svg`) : megapackScene(`scenes/${v.id}.svg`)
    save(`vehicles/${v.id}.svg`, svg(400, 300, v.id === 'powerwall' ? ART.battery(...TONES.white) : `<rect x="50" y="80" width="300" height="140" fill="#f3f4f5" stroke="#b9bdc3" stroke-width="3"/>${[0, 1, 2, 3].map(j => `<rect x="${62 + j * 71}" y="94" width="62" height="112" fill="#e3e5e8" stroke="#c3c7cc" stroke-width="2"/>`).join('')}<rect x="50" y="220" width="300" height="12" fill="#6b7078"/>`))
    continue
  }
  carScene(`scenes/${v.id}.svg`, v.body, v.colors[0], VEHICLE_SKY[v.id])
  carScene(`scenes/${v.id}-mobile.svg`, v.body, v.colors[0], VEHICLE_SKY[v.id], { w: 900, h: 1400, scale: 0.88, cy: 0.84 })
  for (const color of v.colors) save(`vehicles/${v.id}-${color}.svg`, svg(800, 300, carShape(v.body, ...TONES[color])))
  save(`vehicles/${v.id}.svg`, svg(800, 300, carShape(v.body, ...TONES[v.colors[0]])))
}

/* ---------- Kategori, seri, kampanya ve menü ---------- */
for (const c of data('categories')) {
  const tone = { charging: 'white', apparel: 'graphite', energy: 'white', lifestyle: 'silver' }[c.id] ?? 'black'
  save(`categories/${c.id}.svg`, svg(400, 300, `<rect width="400" height="300" fill="url(#b)"/><ellipse cx="200" cy="262" rx="118" ry="9" fill="#000" opacity=".13"/>${ART[c.icon](...TONES[tone])}`, gradient('b', [[0, '#eceef1'], [1, '#d5d9de']])))
}
const COLLECTION = { 'model-s': ['sedan', 'black', 'night'], 'model-3': ['sedan', 'red', 'dusk'], 'model-x': ['suv', 'silver', 'snow'], 'model-y': ['suv', 'white', 'day'], cybertruck: ['truck', 'silver', 'sand'], roadster: ['roadster', 'red', 'night'] }
for (const [id, [body, color, sky]] of Object.entries(COLLECTION)) carScene(`collections/${id}.svg`, body, color, sky, { w: 1600, h: 640, scale: 0.85 })
powerwallScene('collections/tesla-energy.svg', 1600, 640)
const still = (path, arts, bg) => save(path, svg(1600, 640, `<rect width="1600" height="640" fill="url(#b)"/>${arts.map(([art, tone], i) => `<g transform="translate(${1500 - arts.length * 420 + i * 420} 90) scale(1.5)">${ART[art](...TONES[tone])}</g>`).join('')}`, gradient('b', bg, false)))
still('collections/tesla-apparel.svg', [['jacket', 'black'], ['tshirt', 'white']], [[0, '#8b929c'], [1, '#4b515b']])
still('campaigns/kis-hazirligi.svg', [['mat', 'black'], ['rack', 'black']], [[0, '#3f5c7d'], [1, '#a9c0d3']])
still('campaigns/gardirop.svg', [['hoodie', 'graphite'], ['cap', 'black']], [[0, '#4a4038'], [1, '#c7b18d']])
still('campaigns/evde-sarj.svg', [['charger', 'white'], ['cable', 'red']], [[0, '#1b2434'], [1, '#4f6a96']])
still('campaigns/hosgeldin.svg', [['bottle', 'silver'], ['toycar', 'red']], [[0, '#262a31'], [1, '#7b828d']])
still('campaigns/yaz-2026.svg', [['umbrella', 'black'], ['bag', 'sand']], [[0, '#8a5a3c'], [1, '#eec48c']])

save('placeholder.svg', svg(400, 300, '<rect width="400" height="300" fill="#eceef1"/><path d="M130 200l45-55 35 40 25-28 45 43z" fill="#c3c8ce"/><circle cx="245" cy="110" r="16" fill="#c3c8ce"/>'))
console.log(`${count} görsel üretildi`)
