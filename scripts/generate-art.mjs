/**
 * Gera as ilustrações gastronômicas (SVG) da Casa Moscou.
 * Uso: node scripts/generate-art.mjs
 *
 * São ilustrações de marca, provisórias. Quando houver fotografias
 * oficiais, basta atualizar products.image_url no Supabase (ver README).
 * Regra: só desenhar o que consta na descrição oficial de cada item.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'images', 'products')
mkdirSync(outDir, { recursive: true })

const W = 800
const H = 600

/* gerador pseudoaleatório determinístico */
function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

const defs = `
  <defs>
    <radialGradient id="bg" cx="50%" cy="42%" r="75%">
      <stop offset="0" stop-color="#3a2a1f"/>
      <stop offset="0.55" stop-color="#241911"/>
      <stop offset="1" stop-color="#140d09"/>
    </radialGradient>
    <radialGradient id="plateRim" cx="45%" cy="40%" r="65%">
      <stop offset="0" stop-color="#fbf7ef"/>
      <stop offset="0.7" stop-color="#ece2d0"/>
      <stop offset="1" stop-color="#cdbd a3"/>
    </radialGradient>
    <radialGradient id="plateWell" cx="45%" cy="40%" r="60%">
      <stop offset="0" stop-color="#fffdf8"/>
      <stop offset="1" stop-color="#efe6d6"/>
    </radialGradient>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="18"/>
    </filter>
    <filter id="blur4"><feGaussianBlur stdDeviation="4"/></filter>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix values="0 0 0 0 1  0 0 0 0 0.9  0 0 0 0 0.8  0 0 0 0.06 0"/>
    </filter>
    <linearGradient id="gold" x1="0" x2="1">
      <stop offset="0" stop-color="#9c7843"/>
      <stop offset="0.5" stop-color="#e3c68f"/>
      <stop offset="1" stop-color="#9c7843"/>
    </linearGradient>
  </defs>`.replace('#cdbd a3', '#cdbda3')

const background = `
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" filter="url(#grain)"/>`

function plate(cx = 400, cy = 300, r = 235) {
  return `
  <ellipse cx="${cx + 14}" cy="${cy + 26}" rx="${r}" ry="${r * 0.96}" fill="#000" opacity="0.55" filter="url(#soft)"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#plateRim)"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 0.93}" fill="none" stroke="url(#gold)" stroke-width="2" opacity="0.8"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 0.72}" fill="url(#plateWell)"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 0.72}" fill="none" stroke="#d8ccb6" stroke-width="1.5"/>`
}

function svg(body, extraDefs = '') {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img">
${defs.replace('</defs>', `${extraDefs}</defs>`)}
${background}
${body}
</svg>
`
}

function specks(r, n, { x, y, w, h, colors, min = 1, max = 2.6, opacity = 0.8 }) {
  let out = ''
  for (let i = 0; i < n; i++) {
    const c = colors[Math.floor(r() * colors.length)]
    out += `<circle cx="${(x + r() * w).toFixed(1)}" cy="${(y + r() * h).toFixed(1)}" r="${(min + r() * (max - min)).toFixed(2)}" fill="${c}" opacity="${opacity}"/>`
  }
  return out
}

/* ---------------- Sobremesas ---------------- */

function bananaCaramelizada() {
  const r = rng(11)
  const half = (t) => `
    <g transform="${t}">
      <path d="M-160,8 C-110,-48 105,-52 160,-6 C168,4 164,20 150,22 C95,-6 -95,-4 -150,34 C-168,36 -170,20 -160,8Z" fill="url(#caramel)"/>
      <path d="M-150,14 C-100,-30 100,-34 150,-2" fill="none" stroke="#f6c877" stroke-width="5" stroke-linecap="round" opacity="0.55"/>
      <path d="M-120,10 C-60,-18 60,-20 120,0" fill="none" stroke="#fff3d6" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
      ${specks(r, 26, { x: -130, y: -22, w: 260, h: 30, colors: ['#5a2b0b', '#7a3d12'], min: 1, max: 2.2, opacity: 0.55 })}
    </g>`
  const extra = `
    <linearGradient id="caramel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e9a64c"/>
      <stop offset="0.45" stop-color="#b8661f"/>
      <stop offset="1" stop-color="#7a3b10"/>
    </linearGradient>
    <radialGradient id="anglaise" cx="50%" cy="45%" r="60%">
      <stop offset="0" stop-color="#fbeec4"/>
      <stop offset="1" stop-color="#ecd38e"/>
    </radialGradient>
    <radialGradient id="milkIce" cx="40%" cy="35%" r="70%">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.7" stop-color="#f4ecdc"/>
      <stop offset="1" stop-color="#dccdb1"/>
    </radialGradient>`
  return svg(
    `${plate()}
  <path d="M250,318 C240,250 330,220 410,232 C500,244 568,262 560,330 C552,392 460,402 380,396 C300,390 258,370 250,318Z" fill="url(#anglaise)"/>
  <path d="M300,330 C340,350 420,356 500,338" fill="none" stroke="#fff7dd" stroke-width="3" opacity="0.6" stroke-linecap="round"/>
  ${half('translate(395,300) rotate(-8) scale(0.92)')}
  ${half('translate(405,352) rotate(-4) scale(0.82)')}
  <path d="M300,262 C340,250 380,300 430,276 C470,258 500,300 530,286" fill="none" stroke="#8a4513" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
  <g transform="translate(470,232) rotate(-18)">
    <ellipse cx="0" cy="10" rx="66" ry="30" fill="#000" opacity="0.25" filter="url(#blur4)"/>
    <ellipse cx="0" cy="0" rx="62" ry="36" fill="url(#milkIce)"/>
    <path d="M-48,-6 C-20,-24 20,-24 48,-6 M-40,8 C-12,-6 18,-6 44,8" fill="none" stroke="#d8c8aa" stroke-width="2" opacity="0.7"/>
  </g>`,
    extra,
  )
}

function churros() {
  const r = rng(22)
  const stick = (t, len) => {
    let ridges = ''
    for (let i = 0; i < 5; i++) {
      const y = -15 + i * 7.5
      ridges += `<line x1="${-len / 2 + 14}" y1="${y}" x2="${len / 2 - 14}" y2="${y}" stroke="#8d4f1b" stroke-width="2.2" opacity="0.55" stroke-linecap="round"/>`
    }
    return `
    <g transform="${t}">
      <rect x="${-len / 2 + 6}" y="-12" width="${len}" height="34" rx="17" fill="#000" opacity="0.3" filter="url(#blur4)"/>
      <rect x="${-len / 2}" y="-20" width="${len}" height="40" rx="20" fill="url(#dough)"/>
      ${ridges}
      <rect x="${-len / 2 + 10}" y="-16" width="${len - 20}" height="7" rx="3.5" fill="#ffe1a8" opacity="0.45"/>
      ${specks(r, 45, { x: -len / 2 + 8, y: -18, w: len - 16, h: 34, colors: ['#fffaf0', '#f7ead2'], min: 0.8, max: 1.8, opacity: 0.85 })}
    </g>`
  }
  const extra = `
    <linearGradient id="dough" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e7a85a"/>
      <stop offset="0.5" stop-color="#c47a32"/>
      <stop offset="1" stop-color="#8f4f1c"/>
    </linearGradient>
    <radialGradient id="dulce" cx="40%" cy="38%" r="65%">
      <stop offset="0" stop-color="#c98a4a"/>
      <stop offset="0.6" stop-color="#9b5a26"/>
      <stop offset="1" stop-color="#6e3b16"/>
    </radialGradient>
    <radialGradient id="ramekin" cx="45%" cy="40%" r="60%">
      <stop offset="0" stop-color="#fbf6ec"/>
      <stop offset="1" stop-color="#d9cbb2"/>
    </radialGradient>`
  return svg(
    `${plate()}
  ${stick('translate(370,250) rotate(-24)', 250)}
  ${stick('translate(360,310) rotate(-14)', 270)}
  ${stick('translate(380,372) rotate(-6)', 240)}
  <g transform="translate(540,372)">
    <ellipse cx="8" cy="14" rx="74" ry="70" fill="#000" opacity="0.35" filter="url(#blur4)"/>
    <circle r="70" fill="url(#ramekin)"/>
    <circle r="56" fill="url(#dulce)"/>
    <path d="M-30,-28 C-14,-40 12,-40 26,-30" fill="none" stroke="#f3c48f" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
    <circle cx="20" cy="-20" r="5" fill="#ffe2bc" opacity="0.7"/>
  </g>`,
    extra,
  )
}

function brownieComSorvete() {
  const r = rng(33)
  const extra = `
    <linearGradient id="brTop" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6a3f24"/>
      <stop offset="1" stop-color="#3f2213"/>
    </linearGradient>
    <linearGradient id="brSide" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a1f11"/>
      <stop offset="1" stop-color="#22120a"/>
    </linearGradient>
    <radialGradient id="vanilla" cx="38%" cy="32%" r="70%">
      <stop offset="0" stop-color="#fffdf6"/>
      <stop offset="0.65" stop-color="#f6ecd3"/>
      <stop offset="1" stop-color="#dfcca5"/>
    </radialGradient>`
  return svg(
    `${plate()}
  <g transform="translate(372,318)">
    <path d="M-120,-40 L40,-92 L130,-30 L-30,24Z" fill="#000" opacity="0.35" filter="url(#blur4)" transform="translate(10,40)"/>
    <path d="M-125,-50 L35,-100 L125,-40 L-35,12Z" fill="url(#brTop)"/>
    <path d="M-125,-50 L-35,12 L-35,62 L-125,0Z" fill="url(#brSide)"/>
    <path d="M-35,12 L125,-40 L125,10 L-35,62Z" fill="#2c170c"/>
    ${specks(r, 60, { x: -100, y: -85, w: 200, h: 80, colors: ['#7d4c2c', '#2e170b', '#8a5634'], min: 1, max: 3, opacity: 0.7 })}
    <path d="M-90,-48 C-40,-70 10,-30 60,-62 C80,-74 96,-56 104,-48" fill="none" stroke="#2a130a" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
  </g>
  <g transform="translate(400,226)">
    <ellipse cx="6" cy="34" rx="70" ry="22" fill="#000" opacity="0.3" filter="url(#blur4)"/>
    <path d="M-66,18 C-74,-30 -40,-64 0,-64 C40,-64 74,-30 66,18 C40,34 -40,34 -66,18Z" fill="url(#vanilla)"/>
    <path d="M-60,16 C-40,6 -24,26 -6,14 C12,2 30,26 48,12 C56,6 62,10 66,18" fill="none" stroke="#e6d6b3" stroke-width="3"/>
    <path d="M-30,-40 C-18,-52 2,-54 16,-48" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.8"/>
  </g>
  <g>
    ${specks(r, 26, { x: 240, y: 360, w: 120, h: 50, colors: ['#c89355', '#a8743c', '#e0b678'], min: 2.5, max: 6, opacity: 0.95 })}
    ${specks(r, 22, { x: 470, y: 330, w: 110, h: 60, colors: ['#c89355', '#a8743c', '#e0b678'], min: 2.5, max: 6, opacity: 0.95 })}
  </g>`,
    extra,
  )
}

/* ---------------- Proteínas 120g ---------------- */

function iscasDeFrango() {
  const r = rng(44)
  const strip = (x, y, rot, len, wid) => `
    <g transform="translate(${x},${y}) rotate(${rot})">
      <path d="M${-len / 2},0 C${-len / 2},${-wid / 2} ${-len / 4},${-wid / 1.6} 0,${-wid / 2} C${len / 4},${-wid / 2.4} ${len / 2},${-wid / 2} ${len / 2},0 C${len / 2},${wid / 2} ${len / 4},${wid / 1.8} 0,${wid / 2} C${-len / 4},${wid / 2.2} ${-len / 2},${wid / 2} ${-len / 2},0Z" fill="#000" opacity="0.3" filter="url(#blur4)" transform="translate(6,10)"/>
      <path d="M${-len / 2},0 C${-len / 2},${-wid / 2} ${-len / 4},${-wid / 1.6} 0,${-wid / 2} C${len / 4},${-wid / 2.4} ${len / 2},${-wid / 2} ${len / 2},0 C${len / 2},${wid / 2} ${len / 4},${wid / 1.8} 0,${wid / 2} C${-len / 4},${wid / 2.2} ${-len / 2},${wid / 2} ${-len / 2},0Z" fill="url(#crust)"/>
      <path d="M${-len / 2.6},${-wid / 4} C${-len / 6},${-wid / 2.6} ${len / 6},${-wid / 3} ${len / 2.8},${-wid / 4.5}" fill="none" stroke="#ffe0a3" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
      ${specks(r, 40, { x: -len / 2.3, y: -wid / 2.6, w: len / 1.15, h: wid / 1.3, colors: ['#8e5419', '#f3c271', '#b8732b'], min: 1, max: 2.8, opacity: 0.75 })}
    </g>`
  const extra = `
    <linearGradient id="crust" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eab565"/>
      <stop offset="0.55" stop-color="#cf8b37"/>
      <stop offset="1" stop-color="#9a5a1d"/>
    </linearGradient>`
  return svg(
    `${plate()}
  ${strip(330, 240, -30, 170, 52)}
  ${strip(450, 230, 18, 160, 48)}
  ${strip(300, 330, 8, 150, 50)}
  ${strip(420, 320, -12, 180, 54)}
  ${strip(500, 360, 34, 140, 46)}
  ${strip(370, 395, -4, 160, 48)}`,
    extra,
  )
}

function hamburguer() {
  const r = rng(55)
  let marks = ''
  for (let i = -3; i <= 3; i++) {
    marks += `<line x1="${-170 + i * 46}" y1="-170" x2="${30 + i * 46}" y2="170" stroke="#1d0d06" stroke-width="13" stroke-linecap="round" opacity="0.75"/>`
  }
  const extra = `
    <radialGradient id="patty" cx="42%" cy="38%" r="65%">
      <stop offset="0" stop-color="#8a4f2f"/>
      <stop offset="0.6" stop-color="#5e3119"/>
      <stop offset="1" stop-color="#3a1c0d"/>
    </radialGradient>
    <clipPath id="pattyClip"><circle r="142"/></clipPath>`
  return svg(
    `${plate()}
  <g transform="translate(400,300)">
    <circle cx="10" cy="18" r="146" fill="#000" opacity="0.45" filter="url(#blur4)"/>
    <circle r="146" fill="#3b1d0e"/>
    <circle r="142" fill="url(#patty)"/>
    <g clip-path="url(#pattyClip)">
      ${marks}
      ${specks(r, 160, { x: -140, y: -140, w: 280, h: 280, colors: ['#9c5f3a', '#2a1309', '#b06e43', '#4b2512'], min: 1.2, max: 3.6, opacity: 0.6 })}
    </g>
    <path d="M-96,-70 C-60,-110 10,-122 60,-104" fill="none" stroke="#e7a77c" stroke-width="6" stroke-linecap="round" opacity="0.35"/>
    <circle r="142" fill="none" stroke="#2a1309" stroke-width="4" opacity="0.6"/>
  </g>`,
    extra,
  )
}

/* ---------------- Outros (bebidas) ---------------- */

function tableScene(body, extra = '') {
  return svg(
    `<ellipse cx="400" cy="520" rx="360" ry="60" fill="#0c0805" opacity="0.6" filter="url(#soft)"/>
  <rect x="0" y="470" width="${W}" height="${H - 470}" fill="#1a110b" opacity="0.65"/>
  <line x1="0" y1="470" x2="${W}" y2="470" stroke="url(#gold)" stroke-width="1.2" opacity="0.5"/>
  ${body}`,
    `
    <linearGradient id="glassBody" x1="0" x2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.18"/>
      <stop offset="0.25" stop-color="#ffffff" stop-opacity="0.04"/>
      <stop offset="0.8" stop-color="#ffffff" stop-opacity="0.06"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0.22"/>
    </linearGradient>
    <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#cfe6ea" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#8fb9c2" stop-opacity="0.28"/>
    </linearGradient>
    ${extra}`,
  )
}

function glass(x, y, w, h, fill, inner = '') {
  const top = w / 2
  const bot = w * 0.4
  const level = y - h + h * 0.22
  return `
  <g>
    <ellipse cx="${x}" cy="${y + 4}" rx="${bot + 14}" ry="10" fill="#000" opacity="0.45" filter="url(#blur4)"/>
    <path d="M${x - top},${level} L${x - bot},${y} Q${x},${y + 8} ${x + bot},${y} L${x + top},${level} Z" fill="${fill}"/>
    <ellipse cx="${x}" cy="${level}" rx="${top}" ry="9" fill="#ffffff" opacity="0.18"/>
    ${inner}
    <path d="M${x - top},${y - h} L${x - bot},${y} Q${x},${y + 8} ${x + bot},${y} L${x + top},${y - h}" fill="url(#glassBody)" stroke="#f4ead9" stroke-opacity="0.55" stroke-width="2"/>
    <ellipse cx="${x}" cy="${y - h}" rx="${top}" ry="11" fill="none" stroke="#f4ead9" stroke-opacity="0.7" stroke-width="2"/>
    <path d="M${x - top + 14},${y - h + 20} L${x - bot + 10},${y - 14}" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.28"/>
  </g>`
}

function aguaSemGas() {
  const bottle = `
  <g transform="translate(270,0)">
    <ellipse cx="0" cy="476" rx="62" ry="10" fill="#000" opacity="0.45" filter="url(#blur4)"/>
    <path d="M-22,120 L-22,150 C-22,180 -58,190 -58,240 L-58,460 Q-58,474 -44,474 L44,474 Q58,474 58,460 L58,240 C58,190 22,180 22,150 L22,120Z" fill="url(#water)" stroke="#f4ead9" stroke-opacity="0.6" stroke-width="2"/>
    <rect x="-25" y="96" width="50" height="28" rx="5" fill="url(#gold)"/>
    <rect x="-58" y="300" width="116" height="80" fill="#efe6d6" opacity="0.92"/>
    <rect x="-58" y="300" width="116" height="80" fill="none" stroke="url(#gold)" stroke-width="1.5"/>
    <text x="0" y="336" text-anchor="middle" font-family="Georgia, serif" font-size="14" letter-spacing="3" fill="#3b2a20">ÁGUA</text>
    <text x="0" y="358" text-anchor="middle" font-family="Georgia, serif" font-size="10" letter-spacing="2" fill="#6b4a33">SEM GÁS</text>
    <path d="M-44,250 L-44,450" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.25"/>
  </g>`
  return tableScene(`${bottle}${glass(470, 470, 150, 240, 'url(#water)')}`)
}

function aguaComGas() {
  const r = rng(77)
  let bubbles = ''
  for (let i = 0; i < 70; i++) {
    const by = 290 + r() * 175
    const spread = 46 + ((by - 290) / 175) * -16
    const bx = 400 + (r() * 2 - 1) * spread
    const br = 1.5 + r() * 4
    bubbles += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${br.toFixed(1)}" fill="none" stroke="#ffffff" stroke-opacity="${(0.35 + r() * 0.5).toFixed(2)}" stroke-width="1.2"/>`
  }
  let rising = ''
  for (let i = 0; i < 12; i++) {
    rising += `<circle cx="${(330 + r() * 140).toFixed(1)}" cy="${(170 + r() * 80).toFixed(1)}" r="${(1 + r() * 2).toFixed(1)}" fill="#ffffff" opacity="${(0.2 + r() * 0.4).toFixed(2)}"/>`
  }
  return tableScene(`${glass(400, 470, 170, 260, 'url(#water)', bubbles)}${rising}`)
}

function sumoDoLimao() {
  const lemonHalf = (x, y, s) => {
    let seg = ''
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2
      seg += `<line x1="0" y1="0" x2="${(Math.cos(a) * 50).toFixed(1)}" y2="${(Math.sin(a) * 50).toFixed(1)}" stroke="#fff6cf" stroke-width="2.4" opacity="0.9"/>`
    }
    return `
    <g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="6" cy="62" rx="70" ry="14" fill="#000" opacity="0.45" filter="url(#blur4)"/>
      <circle r="64" fill="#e5bf2e"/>
      <circle r="58" fill="#fbf2c4"/>
      <circle r="52" fill="url(#pulp)"/>
      ${seg}
      <circle r="7" fill="#fff6cf"/>
    </g>`
  }
  const extra = `
    <radialGradient id="pulp" cx="50%" cy="50%" r="55%">
      <stop offset="0" stop-color="#fff2a6"/>
      <stop offset="1" stop-color="#f2cf47"/>
    </radialGradient>
    <linearGradient id="juice" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f7e07a" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#e2b52a" stop-opacity="0.85"/>
    </linearGradient>`
  return tableScene(`${glass(360, 470, 120, 170, 'url(#juice)')}${lemonHalf(520, 420, 0.95)}${lemonHalf(610, 448, 0.7)}`, extra)
}

const art = {
  'banana-caramelizada': bananaCaramelizada,
  churros,
  'brownie-com-sorvete': brownieComSorvete,
  'iscas-de-frango': iscasDeFrango,
  hamburguer,
  'agua-sem-gas': aguaSemGas,
  'agua-com-gas': aguaComGas,
  'sumo-do-limao': sumoDoLimao,
}

for (const [slug, fn] of Object.entries(art)) {
  const file = join(outDir, `${slug}.svg`)
  writeFileSync(file, fn())
  console.log('✓', file.replace(root + '/', ''))
}
