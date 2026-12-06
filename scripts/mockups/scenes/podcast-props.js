// Generic podcast kit drawn in SVG, seen from straight above: a handheld dynamic microphone,
// closed headphones, a two-channel audio interface, cables and a notebook. Illustrative only:
// no brand, no model, not the equipment the group borrowed. Each scene places the symbols with
// <use href="#mic" ...>. Light from the top left: shadows fall right and down.
document.body.insertAdjacentHTML("afterbegin", `
<svg width="0" height="0" style="position:absolute">
  <defs>
    <pattern id="mesh" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#9a9da2"/><circle cx="4.5" cy="4.5" r="3" fill="#1d1e21"/></pattern>
    <radialGradient id="ball" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
    <linearGradient id="cyl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050506"/><stop offset=".22" stop-color="#3c3d42"/><stop offset=".3" stop-color="#6b6d73"/><stop offset=".42" stop-color="#26272b"/><stop offset=".85" stop-color="#0d0d0f"/><stop offset="1" stop-color="#020203"/></linearGradient>
    <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e4044"/><stop offset=".25" stop-color="#e9ebee"/><stop offset=".45" stop-color="#8d9095"/><stop offset=".7" stop-color="#c9ccd0"/><stop offset="1" stop-color="#2f3134"/></linearGradient>
    <radialGradient id="cushion" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#55565b"/><stop offset=".5" stop-color="#222326"/><stop offset="1" stop-color="#0a0a0b"/></radialGradient>
    <radialGradient id="cup" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#3a3b3f"/><stop offset="1" stop-color="#111214"/></radialGradient>
    <radialGradient id="knob" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#5a5c61"/><stop offset=".5" stop-color="#1e1f22"/><stop offset="1" stop-color="#060607"/></radialGradient>
    <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4c51"/><stop offset=".5" stop-color="#36383c"/><stop offset="1" stop-color="#26282b"/></linearGradient>
    <filter id="brushed" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".002 .6" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .5 0"/></filter>
    <filter id="drop" x="-30%" y="-30%" width="170%" height="170%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="16"/><feOffset dx="22" dy="28" result="far"/>
      <feGaussianBlur in="SourceAlpha" stdDeviation="4"/><feOffset dx="5" dy="7" result="near"/>
      <feComponentTransfer in="far" result="far2"><feFuncA type="linear" slope=".5"/></feComponentTransfer>
      <feComponentTransfer in="near" result="near2"><feFuncA type="linear" slope=".55"/></feComponentTransfer>
      <feMerge><feMergeNode in="far2"/><feMergeNode in="near2"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>

    <!-- Handheld dynamic microphone, head to the left, origin at the centre of the grille -->
    <g id="mic">
      <ellipse cx="0" cy="0" rx="98" ry="92" fill="url(#mesh)"/>
      <ellipse cx="0" cy="0" rx="98" ry="92" fill="url(#ball)"/>
      <path d="M78 -64 L104 -64 L104 64 L78 64 Z" fill="url(#chrome)"/>
      <path d="M104 -60 L560 -42 L560 42 L104 60 Z" fill="url(#cyl)"/>
      <path d="M560 -42 L600 -40 L600 40 L560 42 Z" fill="url(#chrome)"/>
      <path d="M600 -34 L640 -34 L640 34 L600 34 Z" fill="#141416"/>
    </g>

    <!-- Closed headphones lying cups up; cups at x 0 and 620 -->
    <g id="headphones">
      <path d="M-10 -150 C -40 -470, 660 -470, 630 -150" fill="none" stroke="#0c0c0e" stroke-width="64" stroke-linecap="round"/>
      <path d="M-10 -150 C -40 -470, 660 -470, 630 -150" fill="none" stroke="#5a5b60" stroke-width="8" stroke-linecap="round" transform="translate(-8 -14)" opacity=".7"/>
      <path d="M-10 -150 C -40 -470, 660 -470, 630 -150" fill="none" stroke="#2a2b2f" stroke-width="34" stroke-linecap="round" stroke-dasharray="2 10" opacity=".6"/>
      <g><ellipse cx="0" cy="0" rx="150" ry="172" fill="url(#cushion)"/><ellipse cx="0" cy="6" rx="92" ry="110" fill="#1b1c1f"/><ellipse cx="0" cy="6" rx="92" ry="110" fill="url(#mesh)" opacity=".18"/><ellipse cx="-6" cy="-2" rx="150" ry="172" fill="none" stroke="#7a7b80" stroke-width="3" opacity=".35"/></g>
      <g transform="translate(620 0)"><ellipse cx="0" cy="0" rx="150" ry="172" fill="url(#cushion)"/><ellipse cx="0" cy="6" rx="92" ry="110" fill="#1b1c1f"/><ellipse cx="0" cy="6" rx="92" ry="110" fill="url(#mesh)" opacity=".18"/><ellipse cx="-6" cy="-2" rx="150" ry="172" fill="none" stroke="#7a7b80" stroke-width="3" opacity=".35"/></g>
      <path d="M-62 -172 L-52 -210 L52 -210 L62 -172" fill="none" stroke="url(#chrome)" stroke-width="12"/>
      <path d="M558 -172 L568 -210 L672 -210 L682 -172" fill="none" stroke="url(#chrome)" stroke-width="12"/>
    </g>

    <!-- Two-channel USB audio interface, 640 x 300 -->
    <g id="interface">
      <rect x="0" y="0" width="640" height="300" rx="28" fill="url(#panel)"/>
      <rect x="0" y="0" width="640" height="300" rx="28" filter="url(#brushed)" opacity=".12"/>
      <rect x="3" y="3" width="634" height="294" rx="26" fill="none" stroke="#8d9095" stroke-opacity=".35" stroke-width="3"/>
      ${[150, 330].map((x, i) => `
        <circle cx="${x}" cy="130" r="74" fill="none" stroke="#7ce08f" stroke-width="5" stroke-dasharray="${i ? "180 600" : "120 600"}" transform="rotate(135 ${x} 130)" opacity=".85"/>
        <circle cx="${x}" cy="130" r="60" fill="url(#knob)"/>
        <circle cx="${x}" cy="130" r="56" fill="none" stroke="#000" stroke-width="5" stroke-dasharray="2 4" opacity=".5"/>
        <line x1="${x}" y1="130" x2="${x - 30}" y2="${i ? 92 : 98}" stroke="#e8e8e8" stroke-width="5" stroke-linecap="round" transform="rotate(${i ? 40 : 10} ${x} 130)"/>
        <text x="${x}" y="250" text-anchor="middle" font-family="Sans" font-size="22" fill="#d9dadc" opacity=".65" letter-spacing="2">INPUT ${i + 1}</text>`).join("")}
      <circle cx="525" cy="140" r="86" fill="url(#knob)"/>
      <circle cx="525" cy="140" r="82" fill="none" stroke="#000" stroke-width="5" stroke-dasharray="2 4" opacity=".5"/>
      <line x1="525" y1="140" x2="525" y2="80" stroke="#e8e8e8" stroke-width="5" stroke-linecap="round" transform="rotate(-30 525 140)"/>
      <text x="525" y="268" text-anchor="middle" font-family="Sans" font-size="22" fill="#d9dadc" opacity=".65" letter-spacing="2">OUTPUT</text>
    </g>
  </defs>
</svg>`);

// Cables: a dark rubber stroke with a thin highlight along it.
for (const svg of document.querySelectorAll("svg.cables")) {
  for (const p of [...svg.querySelectorAll("path")]) {
    p.setAttribute("fill", "none");
    p.setAttribute("stroke", "#0b0b0c");
    p.setAttribute("stroke-width", p.dataset.w ?? 22);
    p.setAttribute("stroke-linecap", "round");
    const hl = p.cloneNode();
    hl.setAttribute("stroke", "#6f7075");
    hl.setAttribute("stroke-width", (p.dataset.w ?? 22) / 5);
    hl.setAttribute("transform", "translate(-3 -4)");
    hl.setAttribute("opacity", ".55");
    p.after(hl);
  }
}

// Notebook handwriting: illegible scribbled lines, no words.
for (const el of document.querySelectorAll(".scribble")) {
  const w = +el.dataset.w, lines = +el.dataset.lines, gap = +el.dataset.gap;
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  let d = "";
  for (let l = 0; l < lines; l++) {
    const y0 = l * gap + gap * 0.7;
    const len = w * (l % 5 === 4 ? 0.45 : 0.75 + rnd() * 0.25);
    let x = 0;
    d += `M0 ${y0}`;
    while (x < len) {
      const word = 30 + rnd() * 90;
      const end = Math.min(len, x + word);
      while (x < end) {
        const s = 6 + rnd() * 6;
        d += ` q${s / 2} ${-10 - rnd() * 10} ${s} 0`;
        x += s;
      }
      x += 16;
      d += ` m16 0`;
    }
  }
  el.innerHTML = `<svg width="${w}" height="${lines * gap}" viewBox="0 0 ${w} ${lines * gap}"><path d="${d}" fill="none" stroke="#28324a" stroke-width="2.4" stroke-linecap="round" opacity=".62"/></svg>`;
}
