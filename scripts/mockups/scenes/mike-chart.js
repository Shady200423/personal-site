// MIKE-Studie 2021 (ZHAW), Abbildung 17 "Gerätebesitz nach Alter": children who own a mobile
// phone or smartphone, by age. N = 1047. Values read from the report, page 28.
const rows = [["6–7", 20], ["8–9", 34], ["10–11", 60], ["12–13", 79]];
for (const el of document.querySelectorAll(".chart")) {
  el.innerHTML = `<div class="ink">
    <h1>Children who own<br>a mobile phone</h1>
    <div class="sub">Share of children in Switzerland, by age (%)</div>
    <div class="rule"></div>
    <div class="plot">${rows.map(([, v]) => `<div class="col"><div class="val">${v}%</div><div class="bar" style="height:${v}%"></div></div>`).join("")}</div>
    <div class="ages">${rows.map(([a]) => `<div><span>${a}</span> years</div>`).join("")}</div>
    <div class="src">Source: MIKE study 2021, ZHAW Media Psychology, Fig. 17. Survey of 1,047 children aged 6 to 13 in Switzerland.</div></div>`;
}
