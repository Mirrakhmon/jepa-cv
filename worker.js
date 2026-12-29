// Source of https://jepa.uk (Cloudflare Worker, no libraries). Put your own address in the next line.
const HTML = 'mailto:you@example.com';
/* ---------- every fact about me: the 3D version, the classic version and the PDF are all built from this ---------- */
const MAIL = HTML.match(/mailto:([^"?]+)/)[1];
const LINKEDIN = "https://www.linkedin.com/in/mirrakhmon-khaydarov-2772602a6/", GITHUB = "https://github.com/Mirrakhmon", PDF_URL = "/cv/Mirraxmon-Xaydarov-CV.pdf";
const CV = {
  name: "Mirraxmon Xaydarov",
  role: "Software Developer · C++ · Python · JavaScript",
  summary: "I build web tools for real classroom problems: an app that grades photographed paper tests and a C++ exam-prep site. I have a degree in computer software engineering and teach programming at university. I am looking for a software developer role.",
  projects: [
    { id: "omr", name: "OMR Grading App", tab: "Grading app", art: "sheet", stack: "JavaScript, HTML / CSS, Canvas",
      short: "Web app that prints answer sheets and grades photographed paper tests.",
      why: "My midterms are written on paper, and checking them by hand takes a lot of time.",
      what: "A layout editor for A4 and half-A4 answer sheets, an answer key for each test variant, phone scanning, statistics and Excel export.",
      how: "It finds the corner markers in a photo, straightens the sheet, measures how dark each bubble is and flags unclear marks for a person to check.",
      status: "Tested on more than 30 simulated photos. Real exam papers are the next step.", links: [] },
    { id: "objectlab", name: "ObjectLab", tab: "ObjectLab", art: "classes", stack: "React, Vite, HTML / CSS",
      short: "Exam-prep website for C++ object-oriented programming, in Uzbek and Russian.",
      why: "Students need one place to revise a whole C++ course before the final exam.",
      what: "14 topics with short theory, worked examples and tests, plus 17 coding tasks.",
      how: "Students write C++ in an editor in the browser, get automatic checks and hints, and their progress is saved.",
      status: "Live. Made by a team of five.", links: [["Open ObjectLab", "https://cplus-programming.netlify.app/"]] },
    { id: "http", name: "Python HTTP Server", tab: "HTTP server", art: "wire", stack: "Python, TCP sockets",
      short: "HTTP server written in Python on raw TCP sockets, without frameworks.",
      why: "I want to know what web frameworks do under the surface.",
      what: "It accepts connections, reads the request and answers with a valid HTTP response.",
      how: "The request line is split into method, path and version. Responses are checked with curl.",
      status: "In progress.", links: [] },
    { id: "site", name: "jepa.uk", tab: "This site", art: "hole", stack: "JavaScript, WebGL2, Cloudflare Workers",
      short: "My CV site: up to 90,000 moving points, plus a classic version with the same text.",
      why: "A CV should show what I can build and still be quick to read.",
      what: "An interactive version, a classic version and a one-page PDF, all made from the same text.",
      how: "WebGL2 moves the points on the graphics card. Visitors who ask their device for less motion get the classic version.",
      status: "Live, with no libraries.", links: [["How it works", "/cv/how-it-works"], ["Open the interactive version", "/?3d"]] }
  ],
  skills: [
    ["Programming", [["C++", "teaching, code review"], ["Python", "HTTP server, data science course"], ["JavaScript", "OMR Grading App, jepa.uk"], ["HTML / CSS", "every web project here"]]],
    ["Data and mathematics", [["Data Science", "university course I teach"], ["Numerical Methods", "PhD research"], ["Mathematical Modeling", "PhD research"]]],
    ["Tools", [["Git and GitHub", "version control for my projects"]]]
  ],
  languages: "Uzbek, Russian, English (IELTS 7.0, 2022)",
  job: { title: "Programming Instructor", place: "National Pedagogical University of Uzbekistan", dates: "Sep 2025 to now",
    short: "I teach C++ and OOP, data science and web technologies in Uzbek, Russian and English. I write the code examples and exams, and I review student code.",
    did: ["Teach Computer Programming 2 (C++, OOP), Introduction to Data Science and Web Technologies in Uzbek, Russian and English",
      "Write C++ and Python examples, lab tasks and exams, and review student C++ code",
      "Created the OMR Grading App to replace checking paper tests by hand",
      "Co-created ObjectLab, a C++ exam-prep website with 14 topics and 17 coding tasks"] },
  education: [
    ["In progress", "Independent PhD research", "Mathematical modeling of thermo-electro-elasticity of thin bodies using numerical-analytical methods"],
    ["2023 to 2025", "Master's degree", "Tashkent University of Information Technologies"],
    ["2018 to 2022", "Bachelor of Engineering, Computer Software Engineering", "Inha University in Tashkent"]
  ],
  certs: "Google Cloud: four courses on generative AI. Google: Crash Course on Python, Certified Educator Level 1 and Level 2."
};
const out = (u) => (u.startsWith("http") ? ' target="_blank" rel="noopener"' : "");
/* on small screens the interactive version hides the sentences marked "more" */
const brief = (t, hide) => t.split(/(?<=\.) /).map((x, i) => (hide.includes(i) ? `<span class="more">${x} </span>` : x + " ")).join("").trim();

/* ---------- the interactive page ---------- */
const PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Mirraxmon Xaydarov, Software Developer</title>
<meta name="description" content="Mirraxmon Xaydarov, software developer in Uzbekistan working with C++, Python and JavaScript. Projects, skills, experience and a PDF CV.">
<link rel="canonical" href="https://jepa.uk/">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta property="og:type" content="profile">
<meta property="og:title" content="Mirraxmon Xaydarov, Software Developer">
<meta property="og:description" content="Mirraxmon Xaydarov, software developer in Uzbekistan working with C++, Python and JavaScript. Projects, skills, experience and a PDF CV.">
<meta property="og:url" content="https://jepa.uk/">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Person","name":"Mirraxmon Xaydarov","url":"https://jepa.uk/","jobTitle":"Software Developer","sameAs":["https://www.linkedin.com/in/mirrakhmon-khaydarov-2772602a6/","https://github.com/Mirrakhmon"]}</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;600;800&display=swap">
<style>
:root { color-scheme: light dark; --bg: #0c0a10; --ink: #fff1dc; }
* { box-sizing: border-box; min-width: 0; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 18px/1.5 "Golos Text", "Segoe UI", Arial, sans-serif; }
button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; min-height: 44px; }
a { color: inherit; }
h1, h2 { font-weight: 800; font-size: clamp(2.9rem, min(8.6vw, 13vh), 8.6rem); line-height: .94; letter-spacing: -.045em; margin: 0 0 .28em -.04em; }
h1 span, h2 span { display: table; }
section p { max-width: 34em; margin: 0 0 14px; }
:focus-visible { outline: 3px solid currentColor; outline-offset: 4px; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
@media print {
  body { --bg: #fff !important; --ink: #17131c !important; } nav, canvas, .hint, #dot { display: none !important; }
  .live main { height: auto !important; } .live section { position: static !important; opacity: 1 !important; padding: 10px 0 !important; } .live h1, .live h2 { opacity: 1 !important; font-size: 1.6rem !important; }
  .live #skills button { position: static !important; transform: none !important; }
}
</style>
</head>
<body>
<style>
section { padding: 7vh 5vw; }
body:not(.live) section { padding: 18px 5vw; }
body:not(.live) h1 { font-size: 2.6rem; } body:not(.live) h1 span { display: inline; } body:not(.live) h2 { font-size: 1.5rem; }
body:not(.live) :is(#skills, .pics) button { pointer-events: none; min-height: 0; border: 0; font-weight: 400; }
nav, #skills, .do { display: flex; flex-wrap: wrap; gap: 0 22px; }
nav { padding: 14px 5vw; }
.do button, .big { border-bottom: 2px solid currentColor; font-weight: 600; }
.live { background: none; }
.live canvas { position: fixed; inset: 0; width: 100%; height: 100%; z-index: -1; }
.live main { height: 930vh; }
.live [data-i] { display: none; } .live [data-i].cur { display: block; }
.do button[aria-pressed=true] { border-bottom-width: 5px; }
.go { display: inline-flex; align-items: center; min-height: 44px; padding: 0 20px; margin: 0 8px 8px 0; border-radius: 24px; font-weight: 600; text-decoration: none; box-shadow: inset 0 0 0 2px currentColor; } .go.main { background: #ffd21a; color: #17131c; box-shadow: none; }
.edu b { font-weight: 600; } .live section .edu { margin-bottom: 8px; }
.live section { position: fixed; left: 5vw; bottom: 6vh; padding: 0; opacity: 0; transition: opacity .3s; max-width: 90vw; pointer-events: none; }
.live section p { max-width: min(26em, 82vw); }
.live section.on { opacity: 1; }
.live section.on button, .live section.on a { pointer-events: auto; }
.live h1, .live h2 { opacity: 0; transition: opacity .25s; }
.live .set h1, .live .set h2 { opacity: 1; }
.live nav { position: fixed; top: 0; left: 0; right: 0; z-index: 2; }
.live nav button:last-child { margin-left: auto; }
nav [aria-current=true] { font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 6px; }
.live #skills { display: block; }
.live #skills button { position: fixed; left: 0; top: 0; font-weight: 600; white-space: nowrap; padding: 0 8px; line-height: 1.1; min-height: 28px; border-radius: 14px; background: var(--bg); }
.live #skills button::after { content: ""; position: absolute; inset: -9px 0; }
.live #skills button[aria-pressed=true] { background: var(--ink); color: var(--bg); }
.live #dot { position: fixed; left: 0; top: 0; width: 190px; height: 190px; border-radius: 50%; margin: -95px 0 0 -95px; }
body:not(.live) #dot, body:not(.live) nav button:not(:last-child), body:not(.live) .hint { display: none; }
@media (max-width: 700px) {
  body { font-size: 16.5px; } nav { gap: 0 14px; font-size: 14.5px; padding: 6px 18px; } .live nav button:last-child { margin: 0; }
  .live section { left: 18px; bottom: 4vh; } .live #skills button { font-size: 14px; }
}
@media (max-width: 700px) { .wide, .live [data-n=Home] .tip { display: none !important; } .live [data-n=Education] .edu:first-of-type .more { display: none; } .go { padding: 0 15px; } }
@media (max-width: 700px) and (max-height: 640px) { .live { font-size: 15px; } .live [data-n=Home] .go:last-child { display: none; } }
@media (max-height: 640px) { .live .more, .wide { display: none !important; } }
@media (min-width: 701px) and (max-width: 960px) { nav { gap: 0 14px; font-size: 16px; } }
@media (max-width: 700px) and (max-height: 640px) { .live h1, .live h2 { font-size: 2.4rem; } .live [data-n=Home] .tip { display: none; } }
@media (min-width: 560px) and (max-height: 500px) {
  body { font-size: 15.5px; } .live nav { padding: 4px 5vw; } .live section { bottom: 3vh; } .live section p { max-width: 44vw; margin-bottom: 8px; }
  .live h1, .live h2 { font-size: 2.5rem; } .live [data-n=Home] .tip { display: none; } .live #skills button { font-size: 13px; }
}
</style>
<nav aria-label="Sections"></nav>
<main>
  <section data-n="Home" class="on">
    <h1><span>Mirraxmon</span> <span>Xaydarov</span></h1>
    <p><b>${CV.role}</b><br>${brief(CV.summary, [1])}</p>
    <div><button type="button" class="go main hint" id="see">View projects</button><a class="go" href="${PDF_URL}" download><span class="wide">Download&nbsp;</span>CV (PDF)</a><a class="go" href="${GITHUB}" target="_blank" rel="noopener me">GitHub</a></div>
    <p class="hint tip">Scroll, and these points change shape. Hold to pull them in, let go to throw them.</p>
  </section>
  <section data-n="Projects">
    <h2><span>Projects</span></h2>
    ${CV.projects.map((p, i) => `<p data-i="${i}"><b>${p.name}.</b> ${p.short}<span class="more"><br>${p.status}</span><br><a href="/cv/projects#${p.id}">Read more</a>${p.links.filter((l) => l[1].startsWith("http")).map((l) => ` &nbsp; <a href="${l[1]}"${out(l[1])}>${l[0]}</a>`).join("")}</p>`).join("\n    ")}
    <div class="do hint pics">${CV.projects.map((p) => `<button type="button">${p.tab}</button>`).join("")}</div>
  </section>
  <section data-n="Skills">
    <h2><span>Skills</span></h2>
    <div id="skills"></div>
    <p>Languages: ${CV.languages}.</p>
    <p class="hint">Press a skill to see what it connects to.</p>
  </section>
  <section data-n="Experience">
    <h2><span>Experience</span></h2>
    <p><b>${CV.job.title}</b>, ${CV.job.dates}<br>${CV.job.place}</p>
    <p>${brief(CV.job.short, [1])}</p>
    <div class="do hint pics"><button type="button">Uzbek</button><button type="button">Russian</button><button type="button">English</button></div>
  </section>
  <section data-n="Education">
    <h2><span>Education</span> <span class="wide">&amp; Research</span></h2>
    ${CV.education.map(([d, t, w]) => `<p class="edu"><b>${t}</b>, ${d[0].toLowerCase() + d.slice(1)}<span class="more"><br>${w}</span></p>`).join("\n    ")}
    <p class="edu"><a href="/cv/certificates">Seven certificates from Google</a></p>
    <div class="do hint"><button type="button" data-f="heat">Heat it</button><button type="button" data-f="volt">Apply voltage</button><button type="button" data-f="hit">Strike it</button></div>
  </section>
  <section data-n="Contact">
    <h2><span>Contact</span></h2>
    <p id="mail"><a href="mailto:${MAIL}">${MAIL}</a><br><a href="${LINKEDIN}" target="_blank" rel="noopener me">LinkedIn</a> &nbsp; <a href="${GITHUB}" target="_blank" rel="noopener me">GitHub</a> &nbsp; <a href="${PDF_URL}" download>CV (PDF)</a></p>
    <p class="hint">Press the dot to write to me.</p>
    <p class="hint"><button type="button" class="big" id="again">Back into the hole</button></p>
    <button type="button" id="dot" aria-label="Write an email"></button>
  </section>
</main>

<script id="common" type="x-shader">#version 300 es
precision highp float;
uniform float uT, uF, uHeat, uVolt, uHitT, uMix, uLens, uNode, uD;
uniform vec2 uHit; uniform vec4 uMode; uniform ivec2 uS; uniform vec3 uOff[6]; uniform mat3 uRot;
const float PI = 3.14159265;
</script>
<script id="sim" type="x-shader">
in vec3 aP, aV; in float aH; in vec4 aR; in vec2 aUV; in vec3 aC, aO; in float aI; in vec2 aW, aA, aB;
uniform float dt, uHold, uBurst, uK, uCalm; uniform vec2 uM; uniform float uNear; uniform vec4 uLink;
out vec3 oP; out float oH; out vec3 oV;
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
vec4 shape(int i){
  vec3 p; float h = 0.;
  if (i == 0) {
    if (aR.w < .04) { float a = aR.x * 2. * PI + uT * .02; p = vec3(cos(a), sin(a) * .75, 0.) * (.8 + aR.y * 2.6); p.z = -.6 - aR.z * 2.; h = .1; }
    else { float r = .62 + 1.0 * pow(aR.y, 2.1), a = aR.x * 2. * PI - uT * .95 / pow(r, 1.5) * uCalm;
      p = vec3(cos(a) * r, (aR.z - .5) * .05 * r, sin(a) * r); h = (r - .62) / 1.0; h += .18 * cos(a); p.yz = rot(.3) * p.yz; p.xy = rot(-.2) * p.xy; }
  } else if (i == 4) {
    vec2 q = aUV * 2. - 1., u = aUV; float m1 = sin(uMode.x * PI * u.x) * sin(uMode.y * PI * u.y), m2 = sin(uMode.z * PI * u.x) * sin(uMode.w * PI * u.y);
    float z = .17 * mix(m1, m2, uMix) * sin(uT * 2.2);
    z += .6 * uHeat * (1. - q.x * q.x) * (1. - q.y * q.y); z += .16 * uVolt * sin(q.x * 10. - uT * 9.) * (1. - q.x * q.x * .4);
    float d = distance(q, uHit); z += .3 * exp(-uHitT * 1.3) * exp(-d * 1.6) * sin(d * 13. - uHitT * 13.) * step(d, uHitT * 2.2);
    h = clamp(.5 + z * 2., 0., 1.); p = vec3(q * vec2(1.25, .95), z); p.yz = rot(-.82) * p.yz; p.xz = rot(.36) * p.xz;
  } else if (i == 2) {
    float s = 1.; if (aI >= 0.) { if (abs(aI - uNode) < .1) { s = 1.75; h = 1.; } else if (abs(aI - uLink.x) < .1 || abs(aI - uLink.y) < .1 || abs(aI - uLink.z) < .1 || abs(aI - uLink.w) < .1) { s = 1.25; h = 1.; } }
    p = aC + aO * s;
  } else if (i == 1 || i == 3) { p = vec3(aW, (aR.z - .5) * .09 + .05 * sin(aW.x * 3. + uT * 1.6)); h = aR.y; }
  else { float r = .4 * (1. + .05 * sin(uT * 2.4)); vec3 n = normalize(aR.xyz - .5 + 1e-3); p = n * r * mix(1., pow(aR.w, .33), .5); p.xz = rot(uT * .3) * p.xz; h = aR.y; }
  return vec4(uRot * p * uOff[i].z + vec3(uOff[i].xy, 0.), h);
}
void main(){
  vec3 t; float h; float k = uK;
  if (aI < -5.) {
    float g = smoothstep(.0, .35, uF - aR.x * .12), e = smoothstep(.6, 1., uF + aR.x * .05); vec3 c = vec3(mix(uOff[uS.x].xy, uOff[uS.y].xy, uF), 0.);
    float a = aR.y * 6.28 + uT * 4.; vec3 w = c + vec3(cos(a), sin(a) * .5, sin(a)) * (.25 + .5 * aR.z);
    t = mix(mix(vec3(aA, 0.), w, g), vec3(aB, 0.), e); h = 0.; k *= 1.5;
  } else {
    vec4 A = shape(uS.x), B = shape(uS.y); float g = smoothstep(aR.z * .4, .6 + aR.z * .4, uF); vec4 q = mix(A, B, g);
    vec2 c = mix(uOff[uS.x].xy, uOff[uS.y].xy, g); float w = sin(g * PI) * uCalm; q.xyz -= vec3(c, 0.); q.xz = rot(w * 2.6) * q.xz; q.xyz *= 1. - .35 * w; q.xyz += vec3(c, 0.);
    t = q.xyz; h = q.w;
  }
  vec2 d = aP.xy - uM; float r = length(d) + 1e-3;
  vec3 a = (t - aP) * k * (1. - .93 * uHold) - aV * (uHold > .5 ? 3.2 : 8.5);
  a.xy += d / r * exp(-r * r * 26.) * 26. * uNear * (1. - uHold);
  a += uHold * (vec3(-d / r * 9. / (.35 + r), -aP.z * 6.) + vec3(-d.y, d.x, 0.) / r * 7. / (.4 + r));
  vec3 v = aV + a * dt; v += uBurst * normalize(vec3(d, aR.y - .5) + 1e-3) * (1.5 + 6. * aR.x) * exp(-r * 1.1);
  oV = v; oP = aP + v * dt; oH = h;
}
</script>
<script id="draw" type="x-shader">
in vec3 aP; in float aH; in vec4 aR; in float aI;
uniform vec3 uPal[18]; uniform float uAsp, uPx, uFoc, uHead, uFlood; uniform vec2 uCen;
out vec4 vC;
vec3 pal(int s, float h){ return mix(mix(uPal[s * 3], uPal[s * 3 + 1], smoothstep(0., .5, h)), uPal[s * 3 + 2], smoothstep(.5, 1., h)); }
void main(){
  vec3 p = aP; float al = 1., big = 1.;
  if (aI < -5.) { al = uHead; big = .9; }
  else if (uLens > 0. && p.z < 0.) {
    vec2 c = uOff[0].xy, d = p.xy - c; float b = length(d) + 1e-4, z = -p.z / uOff[0].z, e = uLens * .8 * z / (1. + z * .7) * uOff[0].z * uOff[0].z, q = sqrt(b * b + 4. * e);
    if (aR.x < .14 && aR.w > .04) { p.xy = c - d / b * (q - b) * .5; al = .8; } else p.xy = c + d / b * (q + b) * .5;
  }
  float w = uD - p.z; vec2 s = p.xy * uFoc / w; s.x /= uAsp; gl_Position = vec4(s, clamp(p.z * .1, -.9, .9), 1.);
  if (w < .2) gl_Position = vec4(9.);
  gl_PointSize = uPx * big * (.7 + .8 * aR.y) * uD / w;
  vec2 f = (s - uCen) * vec2(uAsp, 1.); int k = length(f) < uFlood ? uS.y : uS.x;
  vC = vec4(aI < -5. ? uPal[k * 3] : pal(k, aH), al);
}
</script>
<script src="/app.js" defer></script>
</body>
</html>`;

/* ---------- the points: runs in the visitor's browser as /app.js ---------- */
function app() {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const secs = $$('section'), nav = $('nav'), skills = $('#skills'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const BG = ['#0c0a10', '#ffb3a3', '#ffd21a', '#00756c', '#ff5a1f', '#f3f0ea'], INK = ['#fff1dc', '#17131c', '#17131c', '#fffaf0', '#1c0b10', '#17131c'];
const PAL = [['#fff1dc', '#ffae3d', '#e2264d'], ['#17131c', '#17131c', '#d3122f'], ['#17131c', '#17131c', '#e0143c'], ['#fffaf0', '#fffaf0', '#ffe27a'], ['#1c0b10', '#7d0f33', '#fff1dc'], ['#17131c', '#17131c', '#e0143c']];
const SK = ['C++', 'Python', 'HTML / CSS', 'JavaScript', 'Data Science', 'Numerical Methods', 'Mathematical Modeling'];
const NP = [[-1.05, .5, .2], [-.15, .78, -.3], [.98, .74, .15], [.62, .12, .5], [-.35, -.1, .45], [-1.1, -.42, -.35], [.3, -.62, -.2]], NR = [.2, .23, .17, .19, .2, .18, .22];
const LK = [[0, 5], [0, 1], [1, 4], [1, 3], [2, 3], [5, 6], [4, 6], [1, 5]];
const say = (t) => (c) => { c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 200px "Golos Text", "Segoe UI", Arial'; c.fillText(t, 450, 250); };
const ring = (c, x, y, q, full) => { c.beginPath(); c.arc(x, y, q, 0, 7); full ? c.fill() : c.stroke(); };
const PICS = {
  1: [
    (c) => { c.lineWidth = 5; c.strokeRect(270, 20, 360, 460); [1, 3, 0, 2, 2, 1, 3].forEach((k, j) => { for (let i = 0; i < 4; i++) ring(c, 350 + i * 68, 72 + j * 60, 21, i === k); }); },
    (c) => { c.lineWidth = 8; const box = (x, y) => { c.strokeRect(x - 125, y - 65, 250, 130); c.fillRect(x - 125, y - 65, 250, 40); }; box(450, 90); box(270, 400); box(630, 400); c.beginPath(); c.moveTo(450, 155); c.lineTo(450, 245); c.moveTo(270, 335); c.lineTo(270, 245); c.lineTo(630, 245); c.lineTo(630, 335); c.stroke(); },
    (c) => { ring(c, 170, 250, 110, true); ring(c, 730, 250, 110, true); c.fillRect(280, 206, 340, 7); c.fillRect(280, 288, 340, 7); [330, 430, 530].forEach((x) => c.fillRect(x, 188, 44, 44)); [380, 490].forEach((x) => c.fillRect(x, 270, 44, 44)); },
    (c) => { c.lineWidth = 7; [[330, 105], [290, 84], [250, 64], [212, 46]].forEach(([a, b]) => { c.beginPath(); c.ellipse(450, 250, a, b, -.2, 0, 7); c.stroke(); }); c.beginPath(); c.arc(450, 215, 150, 3.0, 6.1); c.stroke(); }],
  3: ['Salom', 'Привет', 'Hello'].map(say)
};

secs.forEach((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s.dataset.n; b.onclick = () => go(i); nav.append(b); });
const plain = document.createElement('button'); plain.type = 'button'; plain.textContent = 'Classic version'; nav.append(plain);
SK.forEach((n) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.setAttribute('aria-pressed', false); skills.append(b); });

const cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
let go = () => {};
plain.onclick = () => { const k = secs.findIndex((s) => s.classList.contains('on')); location.href = k > 0 ? '/cv/' + secs[k].dataset.n.toLowerCase() : '/cv'; };
if (calm && !location.search.includes('3d')) location.replace('/cv'); else if (gl) start();

function start() {
  document.body.prepend(cv);
  const small = innerWidth < 701, N = small ? 34000 : 90000, HN = small ? 7000 : 16000;
  const com = $('#common').textContent.trim();
  const prog = (vs, fs, out) => { const p = gl.createProgram(); [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([t, s]) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); });
    'aP aH aV aR aUV aC aO aI aW aA aB'.split(' ').forEach((n, i) => gl.bindAttribLocation(p, i, n)); if (out) gl.transformFeedbackVaryings(p, out, gl.INTERLEAVED_ATTRIBS); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = gl.getUniformLocation(p, a); } return { p, u }; };
  const sim = prog(com + $('#sim').textContent, '#version 300 es\nprecision highp float; out vec4 o; void main(){ o = vec4(0.); }', ['oP', 'oH', 'oV']);
  const drw = prog(com + $('#draw').textContent, '#version 300 es\nprecision highp float; in vec4 vC; out vec4 o; void main(){ float r = length(gl_PointCoord - .5) * 2.; o = vec4(vC.rgb, vC.a * smoothstep(1., .6, r)); if (o.a < .02) discard; }');
  const bgp = prog('#version 300 es\nout vec2 q; void main(){ q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1.; gl_Position = vec4(q, .99, 1.); }', '#version 300 es\nprecision highp float; in vec2 q; out vec4 o; uniform vec3 c0, c1; uniform float uFlood, uAsp, uE; uniform vec2 uCen; void main(){ float d = length((q - uCen) * vec2(uAsp, 1.)); o = vec4(mix(c1, c0, smoothstep(uFlood - uE, uFlood + uE, d)), 1.); }');

  const rnd = Math.random, S = new Float32Array(N * 7), R = new Float32Array(N * 4), UV = new Float32Array(N * 2), C = new Float32Array(N * 3), O = new Float32Array(N * 3), I = new Float32Array(N), W = new Float32Array(N * 2), A = new Float32Array(N * 2), B = new Float32Array(N * 2);
  const nodeW = NR.map((r) => r * r), sum = nodeW.reduce((a, b) => a + b);
  for (let i = 0; i < N; i++) {
    const a = rnd() * 6.283, d = 1.5 + rnd() * 3; S.set([Math.cos(a) * d, Math.sin(a) * d, (rnd() - .5) * 3], i * 7);
    R.set([rnd(), rnd(), rnd(), rnd()], i * 4); UV.set([rnd(), rnd()], i * 2);
    if (i % 5) { UV[i * 2] = (Math.floor(rnd() * 180) + .5) / 180; UV[i * 2 + 1] = (Math.floor(rnd() * 130) + .5) / 130; }
    if (i < HN) { I[i] = -9; continue; }
    if (rnd() < .8) { let q = rnd() * sum, n = 0; while (n < 6 && (q -= nodeW[n]) > 0) n++; const z = rnd() * 2 - 1, t = rnd() * 6.283, r = Math.sqrt(1 - z * z) * NR[n]; I[i] = n; C.set(NP[n], i * 3); O.set([Math.cos(t) * r, z * NR[n], Math.sin(t) * r], i * 3); }
    else { const [p, q] = LK[rnd() * LK.length | 0], t = rnd(), a0 = NP[p], b0 = NP[q]; I[i] = -1; C.set([0, 1, 2].map((k) => a0[k] + (b0[k] - a0[k]) * t + (k === 1 ? Math.sin(t * Math.PI) * -.08 : 0) + (rnd() - .5) * .012), i * 3); }
  }
  const buf = (d, u = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, u); return b; };
  const bS = [buf(S, gl.DYNAMIC_COPY), buf(S, gl.DYNAMIC_COPY)], bR = buf(R), bUV = buf(UV), bC = buf(C), bO = buf(O), bI = buf(I), bW = buf(W, gl.DYNAMIC_DRAW), bA = buf(A, gl.DYNAMIC_DRAW), bB = buf(B, gl.DYNAMIC_DRAW);
  const vao = [0, 1].map((k) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); const at = (l, b, n, st = 0, of = 0) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, st, of); }; at(0, bS[k], 3, 28, 0); at(1, bS[k], 1, 28, 12); at(2, bS[k], 3, 28, 16); at(3, bR, 4); at(4, bUV, 2); at(5, bC, 3); at(6, bO, 3); at(7, bI, 1); at(8, bW, 2); at(9, bA, 2); at(10, bB, 2); return v; });
  gl.bindVertexArray(null); const tf = gl.createTransformFeedback();

  const D = 4, FOC = 2.2; let w = 1, h = 1, dpr = 1, asp = 1, off = [], heads = [];
  const toWorld = (x, y) => [(x / w * 2 - 1) * asp * D / FOC, (1 - y / h * 2) * D / FOC];
  const toPx = (p) => { const z = D - p[2]; return [(p[0] * FOC / z / asp * .5 + .5) * w, (.5 - p[1] * FOC / z * .5) * h]; };
  const pad = document.createElement('canvas'), px = pad.getContext('2d', { willReadFrequently: true });
  function sample(paint, W0, H0) { pad.width = W0; pad.height = H0; px.fillStyle = '#000'; paint(px); const d = px.getImageData(0, 0, W0, H0).data, o = []; for (let y = 0; y < H0; y += 2) for (let x = 0; x < W0; x += 2) if (d[(y * W0 + x) * 4 + 3] > 120) o.push(x, y); return o; }
  function reHead() {
    heads = secs.map((sec) => sample((c) => { $$('h1 span, h2 span', sec).forEach((e) => { const r = e.getBoundingClientRect(), f = getComputedStyle(e); if (!r.width) return; c.font = `${f.fontWeight} ${f.fontSize} ${f.fontFamily}`; c.letterSpacing = f.letterSpacing; const m = c.measureText(e.textContent), lead = (r.height - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2; c.fillText(e.textContent, r.left, r.top + lead + m.fontBoundingBoxAscent); }); }, w, h));
    pair = '';
  }
  function layout() {
    dpr = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; asp = w / h; cv.width = w * dpr; cv.height = h * dpr; gl.viewport(0, 0, cv.width, cv.height);
    const s = w < 701 && w < h * 1.2, half = asp * D / FOC;
    off = s ? [[0, .55, .62 * Math.min(1, half * 1.15)], [0, .55, half * .8], [0, .42, .6], [0, .45, half * .82], [0, .5, .58], [0, .45, 1]] : [[half * .32, .34, Math.min(1.2, half * .4)], [half * .4, .26, Math.min(1.15, half * .5)], [half * .3, .16, Math.min(1.3, half * .4)], [half * .44, .46, half * .46], [half * .3, .3, Math.min(1.12, half * .36)], [half * .34, .2, 1.25]];
    if (s && h < 640) off[0] = [0, .78, off[0][2] * .8]; if (h < 500 && !s) { off[2][1] = .08; off[2][2] *= .88; }
    reHead();
    pair = ''; [1, 3].forEach((q) => pic(q, at[q])); pic(PICS[on] ? on : 1, at[PICS[on] ? on : 1]);
  }
  function putHead(arr, b, k) { const p = heads[k], n = p.length / 2; for (let i = 0; i < HN; i++) { const q = n ? (rnd() * n | 0) * 2 : 0, o = n ? toWorld(p[q] + rnd() * 2, p[q + 1] + rnd() * 2) : [0, 0]; arr[i * 2] = o[0]; arr[i * 2 + 1] = o[1]; } gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, arr, 0, HN * 2); }
  const at = { 1: 0, 3: 0 }; let shown = 1, picAt = 0;
  function pic(sec, k) {
    if (!PICS[sec]) return; at[sec] = k; shown = sec; picAt = 0;
    const p = sample(PICS[sec][k], 900, 500), n = p.length / 2; let a = 900, b = 0, t = 500, l = 0; for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); b = Math.max(b, p[i]); t = Math.min(t, p[i + 1]); l = Math.max(l, p[i + 1]); }
    const sc = Math.min(2 / Math.max(b - a, sec === 1 ? 1 : 420), 1.35 / (l - t)), m = (a + b) / 2, v = (t + l) / 2;
    for (let i = HN; i < N; i++) { const q = (rnd() * n | 0) * 2; W[i * 2] = (p[q] + rnd() * 2 - m) * sc; W[i * 2 + 1] = (v - p[q + 1] - rnd() * 2) * sc; }
    gl.bindBuffer(gl.ARRAY_BUFFER, bW); gl.bufferSubData(gl.ARRAY_BUFFER, 0, W);
    $$('.pics button', secs[sec]).forEach((e, i) => e.setAttribute('aria-pressed', i === k)); $$('[data-i]', secs[sec]).forEach((e, i) => e.classList.toggle('cur', i === k));
  }

  /* state and input */
  let headT = 0, pair = '', on = -1, f = 0, k0 = 0, T = 0, last = 0, live = false, born = 0, src = 0, draw = N, heat = 0, volt = 0, heatTo = 0, voltTo = 0, hitT = 9, hit = [0, 0], node = -1, hold = 0, burst = 0, near = 0, mw = [9, 9], mx = 0, my = 0, md = 0, mode = 0, fr = 0, sp = 0;
  const MODES = [[2, 1], [2, 2], [3, 1], [3, 2], [1, 2]];
  const unit = () => (document.documentElement.scrollHeight - innerHeight) / (secs.length - 1);
  let want = 0, wantAt = 0;
  go = (i) => { want = i; wantAt = performance.now(); scrollTo({ top: i * unit(), behavior: calm ? 'auto' : 'smooth' }); };
  function begin() { live = true; document.body.classList.add('live'); scrollTo(0, 0); on = -1; const k = secs.findIndex((s) => '#' + s.dataset.n.toLowerCase() === location.hash); layout(); if (k > 0) scrollTo(0, k * unit()); last = 0; born = 0; requestAnimationFrame(frame); }
  addEventListener('resize', () => live && layout()); document.fonts?.load('800 40px "Golos Text"').then(() => document.fonts.load('800 40px "Golos Text"', 'Привет')).then(() => live && layout()).catch(() => {});
  addEventListener('pointermove', (e) => { mw = toWorld(e.clientX, e.clientY); mx = e.clientX / w - .5; my = e.clientY / h - .5; near = e.pointerType === 'mouse' ? 1 : 0; });
  addEventListener('pointerdown', (e) => { if (!live || e.button || (e.target.closest('button, a') && e.target.id !== 'dot')) return; mw = toWorld(e.clientX, e.clientY); hold = 1; });
  const rel = () => { if (hold) { hold = 0; burst = 1; } }; addEventListener('pointerup', rel); addEventListener('pointercancel', () => { hold = 0; }); addEventListener('blur', () => { hold = 0; });
  document.addEventListener('pointerleave', () => { near = 0; });
  addEventListener('keydown', (e) => { if (!live || e.ctrlKey || e.metaKey || e.altKey) return; const d = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[e.key]; if (d) { e.preventDefault(); go(Math.max(0, Math.min(secs.length - 1, (performance.now() - wantAt < 900 ? want : on) + d))); } });
  $$('[data-f]').forEach((b) => { b.onclick = () => { const q = b.dataset.f; if (q === 'heat') heatTo = heatTo ? 0 : 1; if (q === 'volt') voltTo = voltTo ? 0 : 1; if (q === 'hit') { hitT = 0; hit = [rnd() * 1.2 - .6, rnd() * 1.2 - .6]; } if (q !== 'hit') b.textContent = q === 'heat' ? (heatTo ? 'Cool it' : 'Heat it') : voltTo ? 'Cut voltage' : 'Apply voltage'; }; });
  $$('#skills button').forEach((b, i) => { b.onclick = () => { node = node === i ? -1 : i; $$('#skills button').forEach((e, j) => e.setAttribute('aria-pressed', j === node)); }; });
  [1, 3].forEach((q) => $$('.pics button', secs[q]).forEach((b, i) => { b.onclick = () => { pic(q, i); setTimeout(reHead, 0); }; }));
  $('#again').onclick = () => go(0); $('#see').onclick = () => go(1);
  $('#dot').onclick = () => { const a = $('#mail a'); if (a) location.href = a.href; };

  const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255), bgc = BG.map(rgb), pal = new Float32Array(PAL.flat().flatMap(rgb)), rotM = new Float32Array(9);
  const ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  function frame(now) {
    if (!live) return; requestAnimationFrame(frame); cv.style.display = ''; const raw = last ? (now - last) / 1000 : .016, dt = Math.min(.032, raw); last = now; T += dt; born += dt;
    fr++; sp += raw; if (sp > 1.5) { if (fr / sp < 40 && draw > HN + 12000) draw = Math.max(HN + 12000, draw * .75 | 0); fr = sp = 0; }
    const s = Math.max(0, Math.min(secs.length - 1.0001, scrollY / unit())); k0 = Math.floor(s); f = ss(.18, .82, s - k0); const k1 = Math.min(k0 + 1, secs.length - 1), act = f > .5 ? k1 : k0;
    if (pair !== k0 + ':') { pair = k0 + ':'; putHead(A, bA, k0); putHead(B, bB, k1); }
    if (act !== on) { on = act; history.replaceState(null, '', location.pathname + location.search + (on ? '#' + secs[on].dataset.n.toLowerCase() : '')); if (PICS[on]) pic(on, at[on]); else if (on === 0) pic(1, at[1]); secs.forEach((e, i) => { e.classList.toggle('on', i === on); e.inert = i !== on; }); $$('button', nav).forEach((b, i) => i < secs.length && b.setAttribute('aria-current', i === on)); document.body.style.setProperty('--bg', BG[on]); document.body.style.setProperty('--ink', INK[on]); }
    const edge = f < .5 ? f : 1 - f, set = edge < .015 && born > 1.5 && !hold && burst === 0; secs[on].classList.toggle('set', set); secs[on].style.opacity = on === act ? 1 - ss(.02, .22, edge) : ''; secs.forEach((e, i) => { if (i !== on) { e.style.opacity = ''; e.classList.remove('set'); } });
    md += dt / 5; if (md > 1) { md = 0; mode = (mode + 1) % MODES.length; } heat += (heatTo - heat) * dt * 2; volt += (voltTo - volt) * dt * 4; hitT += dt;
    if (on === 3 && (picAt += dt) > 4.2) pic(3, (at[3] + 1) % 3);
    const ya = (calm ? 0 : mx * .5) + (on === 2 ? Math.sin(T * .25) * .25 : 0), xa = calm ? 0 : my * .3, cy = Math.cos(ya), sy = Math.sin(ya), cx = Math.cos(xa), sx = Math.sin(xa); rotM.set([cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy]);
    const c = [off[k0][0] + (off[k1][0] - off[k0][0]) * f, off[k0][1] + (off[k1][1] - off[k0][1]) * f], cen = [c[0] * FOC / D / asp, c[1] * FOC / D], flood = f <= 0 ? -1 : f >= 1 ? 99 : Math.pow(f, 1.7) * (asp + 1.6) * 1.35;
    const share = (o) => { const u = o.u; gl.useProgram(o.p); gl.uniform1f(u.uT, T); gl.uniform1f(u.uF, f); gl.uniform2i(u.uS, k0, k1); gl.uniform3fv(u.uOff, off.flat()); gl.uniform1f(u.uD, D); };
    share(sim); const u = sim.u; gl.uniform1f(u.uHeat, heat); gl.uniform1f(u.uVolt, volt); gl.uniform1f(u.uHitT, hitT); gl.uniform2f(u.uHit, ...hit); gl.uniform4f(u.uMode, ...MODES[mode], ...MODES[(mode + 1) % MODES.length]); gl.uniform1f(u.uMix, ss(.7, 1, md)); gl.uniform1f(u.uNode, node); const L = LK.filter((l) => l.includes(node)).map((l) => (l[0] === node ? l[1] : l[0])); gl.uniform4f(u.uLink, L[0] ?? -4, L[1] ?? -4, L[2] ?? -4, L[3] ?? -4);
    gl.uniformMatrix3fv(u.uRot, false, rotM); gl.uniform1f(u.dt, dt); gl.uniform1f(u.uHold, hold); gl.uniform1f(u.uBurst, burst); gl.uniform1f(u.uK, calm ? 90 : 34); gl.uniform1f(u.uCalm, calm ? 0 : 1); gl.uniform2f(u.uM, ...mw); gl.uniform1f(u.uNear, near); if (burst) burst = 0;
    gl.enable(gl.RASTERIZER_DISCARD); gl.bindVertexArray(vao[src]); gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, tf); gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, bS[1 - src]); gl.beginTransformFeedback(gl.POINTS); gl.drawArrays(gl.POINTS, 0, draw); gl.endTransformFeedback(); gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, null); gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null); gl.disable(gl.RASTERIZER_DISCARD); src = 1 - src;
    gl.disable(gl.BLEND); gl.useProgram(bgp.p); gl.uniform3fv(bgp.u.c0, bgc[k0]); gl.uniform3fv(bgp.u.c1, bgc[k1]); gl.uniform1f(bgp.u.uFlood, flood); gl.uniform1f(bgp.u.uAsp, asp); gl.uniform1f(bgp.u.uE, 2 / h); gl.uniform2f(bgp.u.uCen, ...cen); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); share(drw); const v = drw.u; gl.uniform3fv(v.uPal, pal); gl.uniform1f(v.uAsp, asp); gl.uniform1f(v.uPx, (w < 701 ? 2 : 2.3) * dpr); gl.uniform1f(v.uFoc, FOC); gl.uniform1f(v.uHead, set ? Math.max(0, 1 - ss(0, .4, headT += dt)) : (headT = 0, 1)); gl.uniform1f(v.uLens, k0 === 0 ? 1 - ss(0, .6, f) : 0); gl.uniform1f(v.uFlood, flood); gl.uniform2f(v.uCen, ...cen); gl.bindVertexArray(vao[src]); gl.drawArrays(gl.POINTS, 0, draw); gl.bindVertexArray(null);
    if (on === 2) $$('#skills button').forEach((b, i) => { const p = NP[i], o = off[2], q = [0, 1, 2].map((r) => (rotM[r] * p[0] + rotM[r + 3] * p[1] + rotM[r + 6] * p[2]) * o[2]), e = toPx([q[0] + o[0], q[1] + o[1] - (NR[i] * (i === node ? 1.75 : 1) + .06) * o[2], q[2]]), hw = b.offsetWidth / 2 + 6; e[0] = Math.max(hw, Math.min(w - hw, e[0])); b.style.transform = `translate(${e[0]}px, ${e[1]}px) translate(-50%, 0)`; });
    if (on === 5) { const e = toPx([off[5][0], off[5][1], 0]); $('#dot').style.transform = `translate(${e[0]}px, ${e[1]}px)`; }
  }
  begin();
}
}

/* ---------- figures made of dots, drawn once as SVG ---------- */
function rng(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function dots(groups, box) {
  return `<svg viewBox="${box}" aria-hidden="true">` + groups.map(([color, width, pts]) => `<path fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" d="${pts.map((p) => `M${p[0].toFixed(1)} ${p[1].toFixed(1)}h0`).join("")}"/>`).join("") + "</svg>";
}
const ART = {
  hole(c1 = "#fff1dc", c2 = "#e2264d", c3 = "#ffae3d") {
    const r = rng(7), g = [[], [], []];
    for (let i = 0; i < 3400; i++) {
      const q = .62 + Math.pow(r(), 2) * 1.05, a = r() * 6.2832; let x = Math.cos(a) * q, y = (r() - .5) * .05 * q, z = Math.sin(a) * q;
      [y, z] = [y * .955 - z * .296, y * .296 + z * .955]; [x, y] = [x * .98 + y * .2, -x * .2 + y * .98];
      if (z < 0) { const b = Math.hypot(x, y) + 1e-4, e = .8 * -z / (1 - z * .7), k = (b + Math.sqrt(b * b + 4 * e)) / 2 / b; x *= k; y *= k; }
      const s = 4 / (4 - z) * 230; g[q < .85 ? 0 : q < 1.25 ? 1 : 2].push([x * s, -y * s]);
    }
    return dots([[c2, 4.4, g[2]], [c3, 3.6, g[1]], [c1, 3, g[0]]], "-440 -270 880 480");
  },
  plate() {
    const g = [[], [], []];
    for (let j = 0; j <= 40; j++) for (let i = 0; i <= 58; i++) {
      const u = i / 58, v = j / 40, x = (u * 2 - 1) * 1.25, y = (v * 2 - 1) * .95, w = .3 * Math.sin(Math.PI * u * 2) * Math.sin(Math.PI * v) + .12 * Math.sin(Math.PI * u * 3) * Math.sin(Math.PI * v * 2);
      const Y = y * .62 + w * .78, z = -y * .78 + w * .62, X = x * .94 + z * .34, s = 4 / (4 - z) * 240; g[w > .13 ? 2 : w > -.08 ? 1 : 0].push([X * s, -Y * s]);
    }
    return dots([["#1c0b10", 5, g[0]], ["#7d0f33", 5, g[1]], ["#fff1dc", 5.6, g[2]]], "-400 -270 800 500");
  },
  net(ink = "#17131c", hot = "#d3122f") {
    const r = rng(11), N = [[-1.05, .5, .2], [-.15, .78, .23], [.98, .74, .17], [.62, .12, .19], [-.35, -.1, .2], [-1.1, -.42, .18], [.3, -.62, .22]], L = [[0, 5], [0, 1], [1, 4], [1, 3], [2, 3], [5, 6], [4, 6], [1, 5]], a = [], b = [], red = [];
    N.forEach(([x, y, q], k) => { for (let i = 0; i < 420; i++) { const z = r() * 2 - 1, t = r() * 6.2832, s = Math.sqrt(1 - z * z) * q; (k === 1 ? red : a).push([(x + Math.cos(t) * s) * 270, -(y + z * q) * 270]); } });
    L.forEach(([p, q]) => { for (let i = 0; i <= 60; i++) { const t = i / 60; b.push([(N[p][0] + (N[q][0] - N[p][0]) * t) * 270, -(N[p][1] + (N[q][1] - N[p][1]) * t - Math.sin(t * Math.PI) * .07) * 270]); } });
    return dots([[ink, 2.6, b], [ink, 3.6, a], [hot, 3.8, red]], "-360 -290 700 530");
  },
  sheet() {
    const r = rng(5), a = [], b = []; for (let j = 0; j < 9; j++) { const k = r() * 4 | 0; for (let i = 0; i < 4; i++) { const cx = -90 + i * 60, cy = -160 + j * 40; for (let t = 0; t < 22; t++) a.push([cx + Math.cos(t / 22 * 6.2832) * 14, cy + Math.sin(t / 22 * 6.2832) * 14]); if (i === k) for (let t = 0; t < 46; t++) { const q = Math.sqrt(t / 46) * 10.5, w = t * 2.4; b.push([cx + Math.cos(w) * q, cy + Math.sin(w) * q]); } } }
    return dots([["#17131c", 2.6, a], ["#d3122f", 4, b]], "-180 -200 360 380");
  },
  classes() {
    const a = [], b = [], box = (x, y, o) => { for (let t = 0; t <= 30; t++) o.push([x - 60 + t * 4, y - 32], [x - 60 + t * 4, y + 32], [x - 60 + t * 4, y - 10]); for (let t = 0; t <= 16; t++) o.push([x - 60, y - 32 + t * 4], [x + 60, y - 32 + t * 4]); }, line = (x, y, u, v) => { for (let t = 0; t <= 34; t++) a.push([x + (u - x) * t / 34, y + (v - y) * t / 34]); };
    box(0, -110, b); box(-100, 90, a); box(100, 90, a); line(0, -78, 0, -10); line(-100, -10, 100, -10); line(-100, -10, -100, 58); line(100, -10, 100, 58);
    return dots([["#17131c", 2.8, a], ["#d3122f", 3.4, b]], "-180 -170 360 320");
  },
  wire() {
    const a = [], b = [], ball = (x, o) => { for (let i = 0; i < 420; i++) { const y = 1 - (i + .5) / 210, q = Math.sqrt(1 - y * y), w = i * 2.39996; o.push([x + Math.cos(w) * q * 52, y * 52]); } };
    ball(-120, a); ball(120, a); for (let t = 0; t <= 40; t++) a.push([-64 + t * 3.2, -16], [-64 + t * 3.2, 16]); [-40, 0, 36].forEach((x) => { for (let i = 0; i < 16; i++) b.push([x + i % 4 * 4, -22 + (i >> 2) * 4]); }); [-20, 24].forEach((x) => { for (let i = 0; i < 16; i++) b.push([x + i % 4 * 4, 10 + (i >> 2) * 4]); });
    return dots([["#17131c", 3, a], ["#d3122f", 4, b]], "-180 -120 360 240");
  },
  dot() {
    const g = [[], []];
    for (let i = 0; i < 2300; i++) { const y = 1 - (i + .5) / 2300 * 2, s = Math.sqrt(1 - y * y), a = i * 2.39996; if (Math.sin(a) * s < -.05) continue; g[y > .3 ? 0 : 1].push([Math.cos(a) * s * 200, -y * 200]); }
    return dots([["#d3122f", 6, g[0]], ["#17131c", 4.6, g[1]]], "-215 -215 430 430");
  }
};

/* ---------- the readable site: /cv and its subpages ---------- */
const MENU = [["/cv", "Home"], ["/cv/projects", "Projects"], ["/cv/skills", "Skills"], ["/cv/experience", "Experience"], ["/cv/education", "Education"], ["/cv/contact", "Contact"]];
const PARENT = { "/cv/certificates": "/cv/education", "/cv/research": "/cv/education", "/cv/how-it-works": "/cv/projects" };
const STYLE = `
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth}
body{margin:0;background:#fff;color:#17131c;font:18px/1.6 "Golos Text","Segoe UI",Arial,sans-serif}
a{color:inherit;text-underline-offset:4px}svg{display:block;width:100%;height:auto}
:focus-visible{outline:3px solid currentColor;outline-offset:4px}
.b{padding:clamp(48px,8vw,120px) max(5vw,calc(50vw - 640px))}
.night{background:#0c0a10;color:#fff1dc}.orange{background:#ff5a1f;color:#1c0b10}.yellow{background:#ffd21a;color:#17131c}.teal{background:#00756c;color:#fffaf0}.coral{background:#ffb3a3;color:#17131c}.paper{background:#f3f0ea;color:#17131c}
header{display:flex;flex-wrap:wrap;gap:4px 26px;align-items:center;padding:16px max(5vw,calc(50vw - 640px))}
header a{text-decoration:none;padding:9px 0}header b{font-weight:800;letter-spacing:-.02em}header nav{display:flex;flex-wrap:wrap;gap:0 22px;margin-left:auto}
header [aria-current]{text-decoration:underline;text-decoration-thickness:2px;font-weight:600}
h1{font-weight:800;font-size:clamp(2.7rem,7.4vw,6.6rem);line-height:.95;letter-spacing:-.045em;margin:0 0 .35em -.04em}
h2{font-weight:800;font-size:clamp(1.8rem,3.6vw,3rem);line-height:1.05;letter-spacing:-.03em;margin:0 0 .5em}
h3{font-size:1.35rem;line-height:1.2;letter-spacing:-.01em;margin:0 0 .4em}p{margin:0 0 1em;max-width:36em}.lead{font-size:clamp(1.15rem,1.7vw,1.45rem);line-height:1.45}
.hero{padding-top:clamp(24px,4vw,56px);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:4vw;align-items:center}
.go{display:inline-block;font-weight:600;text-decoration:none;padding:12px 24px;border-radius:28px;background:#17131c;color:#fff;margin:6px 10px 6px 0}.night .go{background:#ffd21a;color:#17131c}.go.line{background:none;color:inherit;box-shadow:inset 0 0 0 2px}
.go:hover{opacity:.85}
.row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:5vw;align-items:center;text-decoration:none}.row svg{transition:transform .5s}.row:hover svg{transform:scale(1.04) rotate(-1.5deg)}.row u{font-weight:600}
.three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(24px,4vw,64px)}
.list{list-style:none;margin:0;padding:0}.list li{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:4px 4vw;align-items:baseline;padding:18px 0;border-top:2px solid}
.list b{font-weight:800;font-size:clamp(1.5rem,3.4vw,2.7rem);line-height:1.08;letter-spacing:-.03em}
.jobs{display:grid;grid-template-columns:minmax(0,11em) minmax(0,1fr);gap:10px 4vw;margin:0;border-top:2px solid;padding-top:22px}.jobs+.jobs{margin-top:34px}.jobs ul{margin:0;padding-left:1.1em}.jobs p{margin:0 0 .5em}
.list a{font-weight:600}.card svg{max-height:270px;margin:0 0 20px}
.cert{display:block;width:100%;height:auto;border-radius:8px;background:#fff}.certs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(28px,4vw,60px);margin-top:36px}.certs a{text-decoration:none}.certs h3{margin:16px 0 4px}.certs p{margin:0 0 4px}.certs u{font-weight:600}.certs img,.row img{transition:transform .4s}.certs a:hover img,.row:hover img{transform:translateY(-6px)}
.case{scroll-margin-top:20px}.case dl{display:grid;grid-template-columns:7.5em minmax(0,1fr);gap:8px 20px;margin:0 0 18px}.case dt{font-weight:600}.case dd{margin:0;max-width:34em}.case svg{max-height:340px}.case+.case{margin-top:clamp(56px,8vw,110px)}
.four{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(24px,3vw,44px)}.four a{text-decoration:none}.four svg{height:190px;margin:0 0 18px}.four u{font-weight:600}.four a:hover svg{transform:scale(1.04)}.four svg{transition:transform .4s}
.say{font-weight:800;font-size:clamp(2.2rem,6vw,5rem);line-height:1;letter-spacing:-.04em;margin:0 0 .15em}
.links a{display:block;font-weight:800;font-size:clamp(1.35rem,4.4vw,3.6rem);line-height:1.2;letter-spacing:-.035em;overflow-wrap:anywhere;padding:12px 0;border-top:2px solid;text-decoration:none}.links a:hover{text-decoration:underline;text-decoration-thickness:3px}
pre{background:#0c0a10;color:#ffd9a0;padding:22px 24px;border-radius:10px;overflow-x:auto;font:15px/1.6 Consolas,monospace;margin:0 0 1.4em}
footer{display:flex;flex-wrap:wrap;gap:6px 24px;padding:26px max(5vw,calc(50vw - 640px));background:#0c0a10;color:#fff1dc;font-size:16px}footer span{margin-right:auto}
@media(max-width:1000px){.four{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.four{grid-template-columns:minmax(0,1fr)}}
@media(max-width:800px){.case dl{grid-template-columns:minmax(0,1fr);gap:2px}.case dd{margin-bottom:10px}body{font-size:17px}.hero,.row,.three,.certs{grid-template-columns:minmax(0,1fr)}header nav{margin:0;gap:0 16px;font-size:16px}.list li,.jobs{grid-template-columns:minmax(0,1fr)}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
@media print{header nav,svg,.go,footer{display:none!important}.b{background:#fff!important;color:#000!important;padding:12px 0!important}h1{font-size:2rem!important}}`;

function sheet(path, title, desc, tone, body) {
  const here = PARENT[path] || path, menu = MENU.map(([p, n]) => `<a href="${p}"${p === here ? ` aria-current="${p === path ? "page" : "true"}"` : ""}>${n}</a>`).join("");
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="https://jepa.uk${path}">
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="https://jepa.uk${path}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;600;800&display=swap"><style>${STYLE}</style></head>
<body><header class="${tone}"><a href="/cv"><b>${CV.name}</b></a><nav aria-label="Pages">${menu}<a href="/?3d${here === "/cv" ? "" : here.replace("/cv/", "#")}">Interactive version</a></nav></header>
<main>${body}</main>
<footer><span>${CV.name}</span><a href="${PDF_URL}" download>CV (PDF)</a><a href="mailto:${MAIL}">Email</a><a href="${LINKEDIN}">LinkedIn</a><a href="${GITHUB}">GitHub</a></footer></body></html>`;
}

const CERTS = [["Generative AI with Vertex AI: Prompt Design", "Google Cloud, December 2026", "E66ERQ87UMC5"], ["Introduction to Vertex AI Studio", "Google Cloud, December 2026", "WFAKN5UQ0JJS"], ["Introduction to Large Language Models", "Google Cloud, December 2026", "U2CX65J7T52B"], ["Introduction to Generative AI", "Google Cloud, December 2026", "LO7DW2OPB2C4"], ["Google Certified Educator Level 2", "Google for Education, December 2025, valid to December 2028", "", "https://edu.google.accredible.com/94b03d28-06e3-4f98-8737-47b59f46a988", "/cert/level2.webp"], ["Google Certified Educator Level 1", "Google for Education, December 2026, valid to December 2029", "", "https://edu.google.accredible.com/d31d49fd-b057-40a2-8d74-323b1fadbe7e", "/cert/level1.webp"], ["Crash Course on Python", "Google, June 2024", "755FJEHA7UNH"]];
const BYTES = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0));
const LEVEL1 = BYTES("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");
const LEVEL2 = BYTES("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");
const JOB = `<div class="jobs"><p>${CV.job.dates}</p><div><h3>${CV.job.title}</h3><p>${CV.job.place}</p><ul>${CV.job.did.map((d) => `<li>${d}</li>`).join("")}</ul></div></div>`;
const EDU = CV.education.map(([d, t, w]) => `<div class="jobs"><p>${d}</p><div><h3>${t}</h3><p>${w}</p></div></div>`).join("");
const SHEETS = {
  "/cv": sheet("/cv", "Mirraxmon Xaydarov, Software Developer", "Software developer in Uzbekistan working with C++, Python and JavaScript. Projects, skills, experience and a PDF CV.", "night", `
<section class="b night hero"><div><h1>${CV.name}</h1><p class="lead"><b>${CV.role}</b><br>${CV.summary}</p><a class="go" href="/cv/projects">View projects</a><a class="go line" href="${PDF_URL}" download>Download CV (PDF)</a><a class="go line" href="${GITHUB}" target="_blank" rel="noopener me">GitHub</a></div>${ART.hole()}</section>
<section class="b coral"><h2>Projects</h2><div class="four">${CV.projects.map((p) => `<a href="/cv/projects#${p.id}">${p.art === "hole" ? ART.hole("#17131c", "#d3122f", "#17131c") : ART[p.art]()}<h3>${p.name}</h3><p>${p.short}</p><u>Read more</u></a>`).join("")}</div></section>
<a class="b yellow row" href="/cv/skills"><div><h2>Skills</h2></div><div>${CV.skills.map(([g, l]) => `<p class="lead"><b>${g}:</b> ${l.map((s) => s[0]).join(", ")}</p>`).join("")}<p class="lead"><b>Languages:</b> ${CV.languages}</p><u>Where I use them</u></div></a>
<a class="b teal row" href="/cv/experience"><div><h2>Experience</h2><p class="lead">${CV.job.title}<br>${CV.job.dates}</p></div><div><p class="lead">${CV.job.short}</p><u>What I do</u></div></a>
<a class="b orange row" href="/cv/education"><div><h2>Education &amp; Research</h2><p class="lead">A bachelor's degree in software engineering, a master's degree and PhD research in mathematical modeling.</p><u>Degrees, research and certificates</u></div>${ART.plate()}</a>`),

  "/cv/projects": sheet("/cv/projects", "Projects | Mirraxmon Xaydarov", "OMR Grading App, ObjectLab, a Python HTTP server and this site: the problem, the solution, how it works and its status.", "coral", `
<section class="b coral"><h1>Projects</h1>${CV.projects.map((p) => `<article class="row case" id="${p.id}"><div><h2>${p.name}</h2><p class="lead">${p.short}</p><dl><dt>Problem</dt><dd>${p.why}</dd><dt>What it does</dt><dd>${p.what}</dd><dt>How it works</dt><dd>${p.how}</dd><dt>Built with</dt><dd>${p.stack}</dd><dt>Status</dt><dd>${p.status}</dd></dl>${p.links.map((l, i) => `<a class="go${i ? " line" : ""}" href="${l[1]}"${out(l[1])}>${l[0]}</a>`).join("")}</div>${p.art === "hole" ? ART.hole("#17131c", "#d3122f", "#17131c") : ART[p.art]()}</article>`).join("")}</section>`),

  "/cv/skills": sheet("/cv/skills", "Skills | Mirraxmon Xaydarov", "C++, Python, JavaScript, HTML and CSS, data science, numerical methods and Git, with the projects where I use them.", "yellow", `
<section class="b yellow hero"><div><h1>Skills</h1><p class="lead">Each skill is listed with the place where I use it.</p></div>${ART.net()}</section>
${CV.skills.map(([g, l], i) => `<section class="b ${["paper", "night", "paper"][i]}"><h2>${g}</h2><ul class="list">${l.map(([n, w]) => `<li><b>${n}</b><span>${w[0].toUpperCase() + w.slice(1)}</span></li>`).join("")}</ul></section>`).join("")}
<section class="b teal"><h2>Languages</h2><p class="lead">${CV.languages}</p></section>`),

  "/cv/experience": sheet("/cv/experience", "Experience | Mirraxmon Xaydarov", "Programming instructor at the National Pedagogical University of Uzbekistan since September 2025.", "teal", `
<section class="b teal"><h1>Experience</h1>${JOB}</section>
<a class="b coral row" href="/cv/projects"><div><h2>Tools I made for this work</h2></div><div><p class="lead">The OMR Grading App and ObjectLab both began as classroom problems.</p><u>See the projects</u></div></a>`),

  "/cv/education": sheet("/cv/education", "Education and research | Mirraxmon Xaydarov", "Bachelor's degree in computer software engineering, master's degree, PhD research and seven certificates from Google.", "orange", `
<section class="b orange hero"><div><h1>Education &amp; Research</h1></div>${ART.plate()}</section>
<section class="b paper">${EDU}<p style="margin-top:34px"><a class="go" href="/cv/research">What my research is about</a></p></section>
<a class="b yellow row" href="/cv/certificates"><div><h2>Certificates</h2><p class="lead">${CV.certs}</p><u>See all seven and check them</u></div><img class="cert" src="/cert/755FJEHA7UNH.jpg" alt="Coursera certificate: Crash Course on Python" width="1772" height="928" loading="lazy"></a>`),

  "/cv/certificates": sheet("/cv/certificates", "Certificates | Mirraxmon Xaydarov", "Seven certificates from Google and Google Cloud, with links to verify each one.", "yellow", `
<section class="b yellow"><h1>Certificates</h1><p class="lead">Press a certificate to check it on the site that issued it.</p><div class="certs">${CERTS.map(([n, w, id, url, img]) => `<a href="${url || "https://www.coursera.org/account/accomplishments/verify/" + id}" target="_blank" rel="noopener"><img class="cert" src="${img || "/cert/" + id + ".jpg"}" alt="Certificate: ${n}" width="1240" height="650" loading="lazy"><h3>${n}</h3><p>${w}</p><u>${url ? "Check on Accredible" : "Check on Coursera"}</u></a>`).join("")}</div></section>`),

  "/cv/research": sheet("/cv/research", "Research | Mirraxmon Xaydarov", "Mathematical modeling of thermo-electro-elasticity of thin bodies: heat, voltage and force acting on one thin plate.", "orange", `
<section class="b orange hero"><div><h1>Research</h1><p class="lead">Mathematical modeling of thermo-electro-elasticity of thin bodies using numerical-analytical methods.</p></div>${ART.plate()}</section>
<section class="b night"><h2>Three things act on one plate</h2><div class="three"><div><h3>Heat</h3><p>A warm material expands. If its edges are held, it has nowhere to go, so it builds up stress or bends.</p></div><div><h3>Voltage</h3><p>In piezoelectric materials an electric field changes the shape, and a change of shape creates electric charge.</p></div><div><h3>Force</h3><p>A load bends the plate or sets it vibrating, and that motion affects the other two.</p></div></div></section>
<section class="b paper"><div class="three"><div><h2>Why coupled</h2><p>Heat, electricity and motion influence each other, so their equations have to be solved together.</p></div><div><h2>Why thin</h2><p>When the thickness is much smaller than the length and width, a three-dimensional problem can be reduced to a two-dimensional one.</p></div><div><h2>How</h2><p>Numerical-analytical methods find part of the answer as a formula and compute the rest.</p></div></div><p><a class="go" href="/?3d#education">Heat, charge and strike the plate yourself</a></p></section>`),

  "/cv/how-it-works": sheet("/cv/how-it-works", "How this site works | Mirraxmon Xaydarov", "How 90,000 points become a black hole, a plate and a network: WebGL2, the lens equation and vibration modes.", "teal", `
<section class="b teal hero"><div><h1>How it works</h1><p class="lead">The interactive version is one set of points that keeps changing shape: up to 90,000 on a computer, 34,000 on a phone.</p><a class="go" href="/?3d">Open it</a></div>${ART.hole()}</section>
<section class="b paper"><h2>The points move on the graphics card</h2><p>Every point is tied to its place by a spring. When you scroll, the place moves and the point follows. The cursor adds its own push or pull. WebGL2 transform feedback updates all positions on the graphics card in every frame.</p><pre>acceleration = (target - position) * stiffness - velocity * damping
velocity    += acceleration * dt
position    += velocity * dt</pre></section>
<section class="b night"><h2>The hole bends light</h2><p>The disc is flat, yet you see its far side above the hole. Light from behind is bent on its way to you. A simplified lens equation moves each point from distance b to a larger distance b′, where θ depends on how far behind the hole the point is.</p><pre>b′ = (b + √(b² + 4θ²)) / 2</pre></section>
<section class="b orange"><h2>The plate vibrates in modes</h2><p>Its shape is a product of two sine waves, and m and n set how many hills fit along each side. This is an illustration, not a result of the research.</p><pre>z(x, y, t) = A · sin(mπx) · sin(nπy) · sin(ωt)</pre></section>
<section class="b yellow"><h2>No libraries</h2><p>The page is plain HTML, CSS and JavaScript, served by a Cloudflare Worker.</p></section>
<section class="b paper"><p><a class="go" href="/cv/projects#site">Back to projects</a></p></section>`),"/cv/contact": sheet("/cv/contact", "Contact | Mirraxmon Xaydarov", "Email, LinkedIn, GitHub and PDF CV of Mirraxmon Xaydarov, software developer in Uzbekistan.", "paper", `
<section class="b paper hero"><div><h1>Contact</h1><p class="lead">I am looking for a software developer role. I am based in Uzbekistan and speak Uzbek, Russian and English.</p><a class="go" href="mailto:${MAIL}">Write an email</a><a class="go line" href="${PDF_URL}" download>Download CV (PDF)</a></div><div style="max-width:400px;margin:auto;width:100%">${ART.dot()}</div></section>
<section class="b night links"><a href="mailto:${MAIL}">${MAIL}</a><a href="${LINKEDIN}">LinkedIn</a><a href="${GITHUB}">GitHub</a></section>`)
};

/* ---------- the one-page PDF, written by hand from the same text ---------- */
const WIDTH = { F1: "02780278035505560556088906670191033303330389058402780333027802780556055605560556055605560556055605560556027802780584058405840556101506670667072207220667061107780722027805000667055608330722077806670778072206670611072206670944066706670611027802780278046905560333055605560500055605560278055605560222022205000222083305560556055605560333050002780556050007220500050005000334026003340584", F2: "02780333047405560556088907220238033303330389058402780333027802780556055605560556055605560556055605560556033303330584058405840611097507220722072207220667061107780722027805560722061108330722077806670778072206670611072206670944066706670611033302780333058405560333055606110556061105560333061106110278027805560278088906110611061106110389055603330611055607780556055605000389028003890584" };
function makePdf() {
  const L = 50, R = 545, body = [], links = [];
  let y = 794;
  const wide = (t, f, s) => { let n = 0; for (const c of t) n += c === "·" ? 278 : +WIDTH[f].substr((c.charCodeAt(0) - 32) * 4, 4); return n * s / 1000; };
  const put = (t, x, f, s, g = 0) => { body.push(`BT ${g} g /${f} ${s} Tf ${x.toFixed(1)} ${y.toFixed(1)} Td (${t.replace(/[\\()]/g, "\\$&")}) Tj ET`); return x + wide(t, f, s); };
  const link = (t, u, x, s) => { const e = put(t, x, "F1", s); links.push(`<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${x.toFixed(1)} ${(y - 3).toFixed(1)} ${e.toFixed(1)} ${(y + s).toFixed(1)}]/A<</S/URI/URI(${u})>>>>`); body.push(`.5 w ${x.toFixed(1)} ${(y - 1.6).toFixed(1)} m ${e.toFixed(1)} ${(y - 1.6).toFixed(1)} l S`); return e; };
  const para = (t, x, s = 10.5) => { let line = ""; for (const w of t.split(" ")) { if (line && x + wide(line + " " + w, "F1", s) > R) { put(line, x, "F1", s); y -= 13.6; line = w; } else line = line ? line + " " + w : w; } put(line, x, "F1", s); y -= 13.6; };
  const head = (t) => { y -= 8; put(t, L, "F2", 12.5); body.push(`.8 w ${L} ${y - 5} m ${R} ${y - 5} l S`); y -= 20; };
  const right = (t) => put(t, R - wide(t, "F1", 10.5), "F1", 10.5, .3);
  const dot = (t) => { put("-", L + 2, "F1", 10.5); para(t, L + 12); };
  put(CV.name, L, "F2", 23); y -= 19; put(CV.role, L, "F2", 11.5); y -= 17;
  let x = put("Uzbekistan", L, "F1", 10.5) + 14; for (const [t, u] of [[MAIL, "mailto:" + MAIL], ["jepa.uk", "https://jepa.uk"], ["LinkedIn", LINKEDIN], ["GitHub", GITHUB]]) x = link(t, u, x, 10.5) + 14;
  y -= 20; para(CV.summary, L);
  head("Projects");
  CV.projects.forEach((p) => { const e = put(p.name, L, "F2", 10.5), u = p.links.find((l) => l[1].startsWith("http")); if (u) link(u[1].replace(/^https:\/\/|\/$/g, ""), u[1], e + 10, 10.5); right(p.stack); y -= 13.6; dot(p.short); if (p.id !== "site") dot(p.id === "http" ? p.how : p.what); if (p.id === "omr") dot(p.how); dot("Status: " + p.status[0].toLowerCase() + p.status.slice(1)); y -= 3; });
  head("Skills");
  CV.skills.forEach(([g, l]) => { const e = put(g + ":", L, "F2", 10.5); para(l.map((s) => s[0]).join(", "), e + 5); });
  const e = put("Languages:", L, "F2", 10.5); para(CV.languages, e + 5);
  head("Experience");
  put(CV.job.title, L, "F2", 10.5); right(CV.job.dates); y -= 13.6; para(CV.job.place, L); CV.job.did.forEach(dot);
  head("Education and research");
  CV.education.forEach(([d, t, w]) => { put(t, L, "F2", 10.5); right(d); y -= 13.6; para(w, L); });
  head("Certificates");
  para(CV.certs, L); link("Check them at jepa.uk/cv/certificates", "https://jepa.uk/cv/certificates", L, 10.5);
  makePdf.end = y;
  const s = body.join("\n"), o = ["<</Type/Catalog/Pages 2 0 R/Lang(en)>>", "<</Type/Pages/Kids[3 0 R]/Count 1>>", `<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 4 0 R/F2 5 0 R>>>>/Contents 6 0 R/Annots[${links.join("")}]>>`, "<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>", "<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>", `<</Length ${s.length}>>stream\n${s}\nendstream`, `<</Title(${CV.name}, CV)/Author(${CV.name})>>`];
  let f = "%PDF-1.4\n"; const at = o.map((b, i) => { const n = f.length; f += `${i + 1} 0 obj\n${b}\nendobj\n`; return n; }), t = f.length;
  f += `xref\n0 ${o.length + 1}\n0000000000 65535 f \n${at.map((n) => String(n).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<</Size ${o.length + 1}/Root 1 0 R/Info 7 0 R>>\nstartxref\n${t}\n%%EOF`;
  return Uint8Array.from(f, (c) => c.charCodeAt(0));
}

/* ---------- what the server answers ---------- */
const ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0c0a10"/><ellipse cx="32" cy="32" rx="25" ry="11" fill="none" stroke="#ffae3d" stroke-width="7" transform="rotate(14 32 32)"/><circle cx="32" cy="30" r="10" fill="#0c0a10" stroke="#fff1dc" stroke-width="3"/></svg>';
const NOT_FOUND = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>404 - Page not found</title></head><body style="background:#0c0a10;color:#fff1dc;font-family:Segoe UI,Arial,sans-serif;padding:12vh 6vw"><h1>404</h1><p>This page fell into the hole.</p><p><a style="color:inherit" href="/">Back to the CV</a></p></body></html>';
const FILES = {
  "/": [PAGE, "text/html; charset=UTF-8"],
  "/app.js": ["(" + app + ")();", "text/javascript; charset=UTF-8"],
  ...Object.fromEntries(Object.entries(SHEETS).map(([p, h]) => [p, [h, "text/html; charset=UTF-8"]])),
  "/robots.txt": ["User-agent: *\nAllow: /\n\nSitemap: https://jepa.uk/sitemap.xml\n", "text/plain; charset=UTF-8"],
  "/sitemap.xml": ['<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ["/", ...Object.keys(SHEETS)].map((p) => "<url><loc>https://jepa.uk" + p + "</loc></url>").join("") + '</urlset>', "application/xml; charset=UTF-8"],
  [PDF_URL]: [makePdf(), "application/pdf"],
  "/cert/level1.webp": [LEVEL1, "image/webp"],
  "/cert/level2.webp": [LEVEL2, "image/webp"],
  "/favicon.svg": [ICON, "image/svg+xml"],
  "/favicon.ico": [ICON, "image/svg+xml"]
};
const CSP = "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self' https://static.cloudflareinsights.com; connect-src 'self' https://cloudflareinsights.com; img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";

export default {
  async fetch(request) {
    const path = new URL(request.url).pathname, file = FILES[path.length > 1 ? path.replace(/\/+$/, "") : path];
    if (/^\/cv\/about\/?$/.test(path)) return Response.redirect("https://jepa.uk/cv", 301);
    const cert = path.match(/^\/cert\/([A-Z0-9]{12})\.jpg$/);
    if (cert && CERTS.some((c) => c[2] === cert[1])) {
      const n = "CERTIFICATE_LANDING_PAGE~" + cert[1], c = CERTS.find((x) => x[2] === cert[1]);
      try {
        const img = await fetch("https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/" + n + "/" + n + ".jpeg", { cf: { cacheTtlByStatus: { "200-299": 604800, "300-599": 0 } } });
        if (img.ok) return new Response(img.body, { headers: { "content-type": "image/jpeg", "cache-control": "public, max-age=604800", "x-content-type-options": "nosniff" } });
      } catch (e) {}
      return new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1772 928"><rect width="1772" height="928" fill="#fff"/><g font-family="Arial" fill="#17131c"><text x="130" y="430" font-size="68" font-weight="700">${c[0]}</text><text x="130" y="530" font-size="46">${c[1]}</text></g></svg>`, { headers: { "content-type": "image/svg+xml", "cache-control": "no-store" } });
    }
    return new Response(file ? file[0] : NOT_FOUND, {
      status: file ? 200 : 404,
      headers: { "content-type": file ? file[1] : "text/html; charset=UTF-8", "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin", "x-frame-options": "DENY", "content-security-policy": CSP }
    });
  }
};
