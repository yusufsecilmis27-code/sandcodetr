(function () {
  const UI = {
    tr: {
      eyebrow: "Sand Travel",
      heroTitle: "Rotayı aç, <em>durak durak</em> gez.",
      heroText: "Her rotada gezilecek yerler sırayla, kısa açıklamalar ve ipuçlarıyla birlikte. Konumu haritada açıp yola çıkabilirsiniz.",
      all: "Tümü",
      stops: n => n + " durak",
      open: "Rotayı gör",
      back: "← Tüm rotalar",
      tip: "İpucu:",
      tips: "Ziyaret ipuçları",
      photoTips: "Fotoğraf ipuçları",
      map: "Haritada aç",
      photo: "Fotoğraf:",
      empty: "Henüz rota yok.",
      notFound: "Bu rota bulunamadı.",
      footer: "Sand Travel · Gezi rotaları",
      title: "Sand Travel | Gezi rotaları"
    },
    en: {
      eyebrow: "Sand Travel",
      heroTitle: "Open a route, explore it <em>stop by stop</em>.",
      heroText: "Each route lists the places to see in order, with short notes and tips. Open any location on the map and go.",
      all: "All",
      stops: n => n + (n === 1 ? " stop" : " stops"),
      open: "See route",
      back: "← All routes",
      tip: "Tip:",
      tips: "Visiting tips",
      photoTips: "Photo tips",
      map: "Open in Maps",
      photo: "Photo:",
      empty: "No routes yet.",
      notFound: "Route not found.",
      footer: "Sand Travel · Travel routes",
      title: "Sand Travel | Travel routes"
    }
  };

  const app = document.getElementById("app");
  let lang = localStorage.getItem("st-lang") || "tr";
  let region = null;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const t = obj => (obj && (obj[lang] || obj.tr)) || "";
  const stopCount = r => r.groups.reduce((n, g) => n + g.stops.length, 0);
  const mapUrl = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const paras = s => s.split(/\n\s*\n/).map(p => `<p>${esc(p.trim())}</p>`).join("");
  // "Başlık: metin" biçimindeki ipucunda başlığı kalın yazar
  const labelled = s => {
    const m = s.match(/^([^:]{1,40}):\s*(.*)$/s);
    return m ? `<b>${esc(m[1])}:</b> ${esc(m[2])}` : esc(s);
  };
  const cam = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg>';
  const pin = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';

  function cover(r, tag) {
    if (r.cover) {
      return `<div class="cover has-img"><img src="images/${esc(r.cover)}" alt="" loading="lazy"><span>${esc(t(r.name))}</span></div>`;
    }
    return `<div class="cover"><span>${esc(t(r.name))}</span></div>`;
  }

  function renderList() {
    const u = UI[lang];
    const regions = [...new Set(ROUTES.map(r => t(r.region)))];
    const list = region ? ROUTES.filter(r => t(r.region) === region) : ROUTES;

    const filters = regions.length > 1
      ? `<div class="filters">
          <button class="chip" type="button" data-region="" aria-pressed="${!region}">${u.all}</button>
          ${regions.map(g => `<button class="chip" type="button" data-region="${esc(g)}" aria-pressed="${g === region}">${esc(g)}</button>`).join("")}
        </div>`
      : "";

    const cards = list.length
      ? `<div class="grid">${list.map(r => `
          <a class="card" href="#${esc(r.id)}">
            ${cover(r)}
            <div class="card-body">
              <span class="meta">${esc(t(r.region))} · ${u.stops(stopCount(r))}</span>
              <h2>${esc(t(r.title))}</h2>
              <p>${esc(t(r.summary))}</p>
              <span class="more">${u.open} →</span>
            </div>
          </a>`).join("")}</div>`
      : `<p class="empty">${u.empty}</p>`;

    app.innerHTML = `
      <section class="hero">
        <p class="eyebrow">${u.eyebrow}</p>
        <h1>${u.heroTitle}</h1>
        <p>${u.heroText}</p>
      </section>
      ${filters}
      ${cards}`;

    app.querySelectorAll("[data-region]").forEach(b => b.addEventListener("click", () => {
      region = b.dataset.region || null;
      renderList();
    }));
    document.title = u.title;
  }

  function renderRoute(r) {
    const u = UI[lang];
    if (!r) {
      app.innerHTML = `<a class="back" href="#">${u.back}</a><p class="empty">${u.notFound}</p>`;
      return;
    }
    let n = 0;
    const photos = s => {
      if (!s.photos || !s.photos.length) return "";
      const imgs = s.photos.map(p => `<img src="images/${esc(p)}" alt="${esc(t(s.name))}" loading="lazy">`).join("");
      return `<div class="photos${s.photos.length === 1 ? " single" : ""}">${imgs}</div>`
        + (s.credit ? `<p class="credit">${u.photo} ${esc(s.credit)}</p>` : "");
    };
    app.innerHTML = `
      <a class="back" href="#">${u.back}</a>
      ${r.cover ? `<div class="detail-cover"><img src="images/${esc(r.cover)}" alt=""><h1>${esc(t(r.name))}</h1></div>` : ""}
      <section class="detail-head">
        ${r.cover ? "" : `<h1>${esc(t(r.name))}</h1>`}
        <p class="sub">${esc(t(r.title))}</p>
        <p class="meta">${esc(t(r.region))} · ${u.stops(stopCount(r))}</p>
        <p>${esc(t(r.summary))}</p>
      </section>
      ${r.groups.map(g => `
        <section class="group">
          <h2>${esc(t(g.name))} <small>${u.stops(g.stops.length)}</small></h2>
          <ol class="stops">
            ${g.stops.map(s => `
              <li class="stop">
                ${photos(s)}
                <div class="stop-body">
                  <span class="n">${++n}</span>
                  <div>
                    <h3>${esc(t(s.name))}</h3>
                    ${s.subtitle ? `<p class="stop-sub">${esc(t(s.subtitle))}</p>` : ""}
                    <div class="stop-text">${paras(t(s.text))}</div>
                    ${s.tip ? `<p class="tip"><b>${u.tip}</b> ${esc(t(s.tip))}</p>` : ""}
                    ${s.tips && s.tips.length ? `<div class="tip tips"><b>${u.tips}</b><ul>${s.tips.map(x => `<li>${labelled(t(x))}</li>`).join("")}</ul></div>` : ""}
                    ${s.photoTips && s.photoTips.length ? `<div class="tip tips phototips"><b>${cam}${u.photoTips}</b><ul>${s.photoTips.map(x => `<li>${labelled(t(x))}</li>`).join("")}</ul></div>` : ""}
                    ${s.map ? `<a class="map" href="${mapUrl(s.map)}" target="_blank" rel="noopener">${pin}${u.map}</a>` : ""}
                  </div>
                </div>
              </li>`).join("")}
          </ol>
        </section>`).join("")}`;
    document.title = t(r.name) + " · " + u.title;
    app.querySelectorAll(".photos:not(.single) img").forEach(img => {
      if (img.complete) fitGallery(img.parentElement);
      else img.addEventListener("load", () => fitGallery(img.parentElement));
    });
  }

  // Galeri yüksekliğini fotoğrafların oranına göre ayarlar: satırı doldursun, sağda boşluk kalmasın
  function fitGallery(g) {
    const imgs = [...g.querySelectorAll("img")];
    const ratios = imgs.map(i => i.naturalWidth && i.naturalHeight ? i.naturalWidth / i.naturalHeight : 0);
    if (ratios.some(x => !x)) return;
    const sum = ratios.reduce((a, b) => a + b, 0);
    const min = innerWidth <= 560 ? 220 : 300;
    const h = Math.min(460, Math.max(min, (g.clientWidth - 4 * (imgs.length - 1)) / sum));
    g.style.setProperty("--h", h + "px");
    imgs.forEach((img, i) => img.style.flexGrow = ratios[i]);
  }
  let rt;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => app.querySelectorAll(".photos:not(.single)").forEach(fitGallery), 150);
  });

  function render() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id) renderRoute(ROUTES.find(r => r.id === id));
    else renderList();
  }

  function setLang(l) {
    lang = UI[l] ? l : "tr";
    localStorage.setItem("st-lang", lang);
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = UI[lang][el.dataset.i18n]);
    region = null;
    render();
  }

  // Fotoğrafa tıklayınca büyük göster
  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = "<img alt=''>";
  document.body.appendChild(box);
  box.addEventListener("click", () => box.classList.remove("open"));
  document.addEventListener("keydown", e => { if (e.key === "Escape") box.classList.remove("open"); });
  app.addEventListener("click", e => {
    const img = e.target.closest(".photos img");
    if (!img) return;
    box.firstChild.src = img.src;
    box.firstChild.alt = img.alt;
    box.classList.add("open");
  });

  document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
  window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
  setLang(lang);
})();
