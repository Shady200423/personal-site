// Fills every <div class="iphone" data-src="…" data-url="…"> with a phone around a real capture.
const lock = '<svg viewBox="0 0 11 13" width="13" height="15"><path d="M2.5 5.5V4a3 3 0 0 1 6 0v1.5" fill="none" stroke="#6b665e" stroke-width="1.4"/><rect x="0.5" y="5.5" width="10" height="7" rx="1.6" fill="#6b665e"/></svg>';
const status = '<svg viewBox="0 0 92 18"><g fill="#1a1816"><rect x="0" y="11" width="4" height="7" rx="1"/><rect x="6" y="8" width="4" height="10" rx="1"/><rect x="12" y="4" width="4" height="14" rx="1"/><rect x="18" y="0" width="4" height="18" rx="1"/><path d="M38 6a14 14 0 0 1 20 0l-2.2 2.3a10.8 10.8 0 0 0-15.6 0zM42 10.4a8 8 0 0 1 12 0l-2.2 2.3a4.8 4.8 0 0 0-7.6 0zM48 18l-3-3.2a4 4 0 0 1 6 0z"/><rect x="64" y="1" width="25" height="16" rx="4.5" fill="none" stroke="#1a1816" stroke-width="1.6" opacity=".45"/><rect x="66.5" y="3.5" width="17" height="11" rx="2.5"/><rect x="90" y="6" width="2" height="6" rx="1" opacity=".45"/></g></svg>';
for (const el of document.querySelectorAll(".iphone")) {
  el.insertAdjacentHTML("beforeend", `
    <div class="ph-btn" style="left:-5px;top:210px;height:56px"></div>
    <div class="ph-btn" style="left:-5px;top:300px;height:96px"></div>
    <div class="ph-btn" style="left:-5px;top:412px;height:96px"></div>
    <div class="ph-btn" style="right:-5px;top:330px;height:150px;transform:scaleX(-1)"></div>
    <div class="ph-body"><div class="ph-glass"><div class="ph-screen">
      <div class="ph-status"><span>${el.dataset.time ?? "10:24"}</span>${status}</div>
      <img class="ph-page" src="${el.dataset.src}" alt="">
      <div class="ph-bar"><div class="ph-url">${lock}${el.dataset.url}</div><div class="ph-home"></div></div>
      <div class="ph-island"></div>
    </div><div class="ph-sheen"></div></div></div>`);
}
