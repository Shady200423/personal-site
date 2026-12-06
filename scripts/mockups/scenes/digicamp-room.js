// Rows of desks and chair backs in one-point perspective, far to near. The nearer a row,
// the larger, lower and softer it is. data-* on .rows: horizon (y of the vanishing point),
// cx (its x), spread (half-width per unit of depth), list of row ys.
for (const box of document.querySelectorAll(".rows")) {
  const h = +box.dataset.horizon, cx = +box.dataset.cx, spread = +box.dataset.spread, bottom = +box.dataset.bottom;
  const ys = box.dataset.ys.split(",").map(Number);
  let html = "";
  ys.forEach((y, i) => {
    const k = (y - h) / (bottom - h);
    const hw = spread * k, blur = Math.max(0, (k - 0.42) * 34);
    const deskH = 150 * k;
    html += `<div class="desk" style="left:${cx - hw}px;width:${hw * 2}px;top:${y}px;height:${deskH + 400}px;filter:blur(${blur}px)"></div>`;
    const cw = 190 * k, chH = 170 * k, gap = 330 * k;
    const n = Math.floor((hw * 2 - cw) / gap);
    const start = cx - (n * gap) / 2 + (i % 2 ? gap / 2 : 0) - cw / 2;
    for (let j = 0; j <= n - (i % 2); j++) {
      const x = start + j * gap;
      html += `<div class="chair" style="left:${x}px;top:${y - chH * 0.62 + 10 * k}px;width:${cw}px;height:${chH + 400}px;border-radius:${30 * k}px ${30 * k}px 0 0;filter:blur(${blur}px)"></div>`;
    }
  });
  box.innerHTML = html;
}
