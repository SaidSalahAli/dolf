// Canvas and WebGL pieces of the page. Each one pauses itself when off screen
// and registers its own cleanup in `off`.

export type Tick = (dt: number) => void

const hex = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) / 255)

const watch = (el: Element, off: Array<() => void>, onResize: () => void, onVisible: (v: boolean) => void) => {
  const ro = new ResizeObserver(onResize)
  ro.observe(el)
  const io = new IntersectionObserver((es) => onVisible(es[0].isIntersecting))
  io.observe(el)
  off.push(() => { ro.disconnect(); io.disconnect() })
}

/* ---------- WebGL flow: domain-warped noise in the brand colours ---------- */
const FS = `precision mediump float;uniform vec2 R;uniform float T;uniform vec2 M;uniform vec3 A;uniform vec3 B;uniform vec3 C;uniform vec3 D;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){v+=a*n(p);p=r*p*2.02;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=uv*vec2(R.x/R.y,1.)*1.5+(M-.5)*.35;float t=T*.05;
vec2 q=vec2(fbm(p+vec2(0.,t)),fbm(p+vec2(5.2,1.3)-t));
vec2 r=vec2(fbm(p+3.*q+vec2(1.7,9.2)+t*1.4),fbm(p+3.*q+vec2(8.3,2.8)-t*.9));
float f=fbm(p+3.2*r);
vec3 c=mix(A,B,clamp(f*f*2.2,0.,1.));
c=mix(c,C,clamp(pow(length(q),3.)*.9,0.,1.)*.9);
c=mix(c,D,clamp(pow(r.y,5.)*2.,0.,1.)*.55);
c*=1.-.45*pow(length(uv-vec2(.62,.62)),2.);
c+=(h(floor(gl_FragCoord.xy))-.5)*.018;
gl_FragColor=vec4(c,1.);}`

export function makeFlow(cv: HTMLCanvasElement, cols: string[], scale: number, off: Array<() => void>): Tick {
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
  if (!gl) {
    cv.style.background = `radial-gradient(circle at 70% 30%,${cols[2]},transparent 55%),${cols[0]}`
    return () => {}
  }
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s }
  const pr = gl.createProgram()!
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'))
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS))
  gl.linkProgram(pr)
  gl.useProgram(pr)
  const b = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, b)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(pr, 'p')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  const U = (k: string) => gl.getUniformLocation(pr, k)
  ;['A', 'B', 'C', 'D'].forEach((k, i) => gl.uniform3fv(U(k), hex(cols[i])))
  const uR = U('R'), uT = U('T'), uM = U('M')
  let t = Math.random() * 50, vis = true, mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5
  const size = () => {
    cv.width = Math.max(2, (cv.clientWidth * scale) | 0)
    cv.height = Math.max(2, (cv.clientHeight * scale) | 0)
    gl.viewport(0, 0, cv.width, cv.height)
    gl.uniform2f(uR, cv.width, cv.height)
  }
  const draw = () => { gl.uniform1f(uT, t); gl.uniform2f(uM, mx, my); gl.drawArrays(gl.TRIANGLES, 0, 3) }
  const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = 1 - (e.clientY - r.top) / r.height }
  const host = cv.parentElement!
  host.addEventListener('pointermove', move, { passive: true })
  off.push(() => { host.removeEventListener('pointermove', move); gl.getExtension('WEBGL_lose_context')?.loseContext() })
  size(); draw()
  watch(cv, off, () => { size(); draw() }, (v) => { vis = v })
  return (dt) => { if (!vis) return; t += dt; mx += (tx - mx) * 0.03; my += (ty - my) * 0.03; draw() }
}

/* ---------- the story year, drawn as a dot matrix that re-forms when it changes ---------- */
export function makeYear(cv: HTMLCanvasElement, ink: { r: number; g: number; b: number }, off: Array<() => void>) {
  const ctx = cv.getContext('2d')!
  const offc = document.createElement('canvas')
  const oc = offc.getContext('2d', { willReadFrequently: true })!
  let w = 0, h = 0, g = 10, cols = 0, rows = 0, t = 0, vis = true, txt = '2006'
  let cur = new Float32Array(0), tgt = new Float32Array(0)
  const set = (s: string) => {
    txt = s
    if (!cols) return
    offc.width = cols; offc.height = rows
    oc.clearRect(0, 0, cols, rows); oc.fillStyle = '#000'; oc.textBaseline = 'middle'
    const f = (z: number) => `600 ${z}px "IBM Plex Sans Condensed",sans-serif`
    let fs = rows * 1.18
    oc.font = f(fs)
    const mw = oc.measureText(s).width
    if (mw > cols * 0.97) { fs *= (cols * 0.97) / mw; oc.font = f(fs) }
    oc.fillText(s, 0, rows * 0.54)
    const d = oc.getImageData(0, 0, cols, rows).data
    for (let i = 0; i < cols * rows; i++) tgt[i] = d[i * 4 + 3] / 255
  }
  const draw = () => {
    ctx.clearRect(0, 0, w, h)
    const c = `${ink.r | 0},${ink.g | 0},${ink.b | 0}`
    ctx.fillStyle = `rgba(${c},.13)`; ctx.beginPath()
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      if (cur[y * cols + x] < 0.3) { const cx = x * g + g / 2, cy = y * g + g / 2, r = g * 0.09; ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, 6.2832) }
    }
    ctx.fill(); ctx.fillStyle = `rgb(${c})`; ctx.beginPath()
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const v = cur[y * cols + x]
      if (v > 0.06) { const cx = x * g + g / 2, cy = y * g + g / 2, r = g * 0.47 * v * (1 + 0.07 * Math.sin(t * 2.2 + x * 0.35 + y * 0.27)); ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, 6.2832) }
    }
    ctx.fill()
  }
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2)
    w = cv.clientWidth; h = cv.clientHeight
    cv.width = w * d; cv.height = h * d
    ctx.setTransform(d, 0, 0, d, 0, 0)
    g = Math.max(7, Math.round(w / 90)); cols = Math.ceil(w / g); rows = Math.ceil(h / g)
    cur = new Float32Array(cols * rows); tgt = new Float32Array(cols * rows)
    set(txt); cur.set(tgt); draw()
  }
  watch(cv, off, size, (v) => { vis = v })
  document.fonts?.load('600 100px "IBM Plex Sans Condensed"').then(() => { set(txt); cur.set(tgt); draw() })
  const tick: Tick = (dt) => {
    if (!vis || !cols) return
    t += dt
    for (let i = 0; i < cur.length; i++) { const k = Math.min(1, dt * (3 + 7 * ((i % cols) / cols))); cur[i] += (tgt[i] - cur[i]) * k }
    draw()
  }
  return { set, tick }
}

/* ---------- case card: halftone dots and the title letters ride the same wave ---------- */
export function makeCard(card: HTMLElement, ink: string, off: Array<() => void>): Tick {
  const cv = card.querySelector('canvas')!, ctx = cv.getContext('2d')!
  const h3 = card.querySelector('h3')!
  const lts = Array.from(card.querySelectorAll<HTMLElement>('.lt'))
  const mvs = Array.from(card.querySelectorAll<HTMLElement>('.mv'))
  let w = 0, h = 0, t = Math.random() * 20, vis = true, px = -999, py = -999
  let clr = { x: 0, y: 0, w: 0, h: 0 }, pts: number[][] = [], mp: number[][] = []
  const scale = (): [DOMRect, number] => { const cr = card.getBoundingClientRect(); return [cr, cr.width / card.offsetWidth || 1] }
  const measure = () => {
    const [cr, sc] = scale()
    const rel = (el: Element) => { const r = el.getBoundingClientRect(); return { x: (r.left - cr.left) / sc, y: (r.top - cr.top) / sc, w: r.width / sc, h: r.height / sc } }
    lts.forEach((l) => (l.style.transform = '')); mvs.forEach((m) => (m.style.transform = ''))
    const hr = rel(h3)
    clr = { x: hr.x - 110, y: hr.y - 110, w: hr.w + 220, h: hr.h + 220 }
    pts = lts.map((l) => { const r = rel(l); return [r.x + r.w / 2, r.y + r.h / 2, r.h * 0.42] })
    mp = mvs.map((m) => { const r = rel(m); return [r.x + r.w / 2, r.y + r.h / 2] })
  }
  const field = (x: number, y: number) =>
    ((Math.sin(x * 0.018 + t * 0.9) + Math.sin(y * 0.022 - t * 0.7) + Math.sin((x + y) * 0.011 + t * 0.5) + Math.sin(Math.hypot(x - w * 0.7, y - h * 0.4) * 0.03 - t * 1.2)) / 4 + 1) / 2
  const offset = (x: number, y: number, amp: number) => {
    const dx = x - px, dy = y - py, d = Math.hypot(dx, dy)
    let ox = Math.sin(t * 0.8 + y * 0.012) * 2, oy = (field(x, y) - 0.5) * 14
    if (d < 180 && d > 0) { const f = (1 - d / 180) ** 2 * amp; ox += (dx / d) * f; oy += (dy / d) * f }
    return [ox, oy]
  }
  const draw = () => {
    ctx.clearRect(0, 0, w, h); ctx.fillStyle = ink; ctx.beginPath()
    const g = 15, mr = g * 0.46
    for (let y = g / 2; y < h; y += g) for (let x = g / 2; x < w; x += g) {
      let v = field(x, y); v = v * v * v
      const d = Math.hypot(x - px, y - py)
      if (d < 150) v = Math.max(v, (1 - d / 150) ** 2)
      if (x > clr.x && x < clr.x + clr.w && y > clr.y && y < clr.y + clr.h) {
        let m = 1e9
        for (let k = 0; k < pts.length; k++) { const q = pts[k], e = Math.hypot(x - q[0], (y - q[1]) * 1.15) - q[2]; if (e < m) m = e }
        const s = Math.min(1, Math.max(0, m / 95)); v *= 0.08 + 0.92 * s * s * (3 - 2 * s)
      }
      const r = mr * v
      if (r > 0.5) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.2832) }
    }
    ctx.fill()
    lts.forEach((l, i) => { const p = pts[i]; if (!p) return; const o = offset(p[0], p[1], 36); l.style.transform = `translate(${o[0].toFixed(1)}px,${o[1].toFixed(1)}px)` })
    mvs.forEach((m, i) => { const p = mp[i]; if (!p) return; const o = offset(p[0], p[1], 16); m.style.transform = `translate(${(o[0] * 0.5).toFixed(1)}px,${(o[1] * 0.5).toFixed(1)}px)` })
  }
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2)
    w = card.offsetWidth; h = card.offsetHeight
    cv.width = w * d; cv.height = h * d; cv.style.width = w + 'px'; cv.style.height = h + 'px'
    ctx.setTransform(d, 0, 0, d, 0, 0); measure(); draw()
  }
  const move = (e: PointerEvent) => { const [cr, sc] = scale(); px = (e.clientX - cr.left) / sc; py = (e.clientY - cr.top) / sc }
  const leave = () => { px = py = -999 }
  card.addEventListener('pointermove', move, { passive: true })
  card.addEventListener('pointerleave', leave)
  off.push(() => {
    card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave)
    lts.forEach((l) => (l.style.transform = '')); mvs.forEach((m) => (m.style.transform = ''))
  })
  watch(card, off, size, (v) => { vis = v })
  document.fonts?.ready.then(() => { measure(); draw() })
  return (dt) => { if (vis) { t += dt; draw() } }
}
