// Renders the cards in artifacts.js into #grid.
(function () {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Only allow http(s) links or relative paths (no "javascript:" etc.).
  const safeUrl = u => /^(https?:\/\/|[\w.\/-]+$)/i.test(u || "") ? esc(u) : "#";

  const badge = a => a.status === "complete"
    ? '<span class="badge done">Complete</span>'
    : '<span class="badge plan">Planned</span>';

  const top = a => `<div class="top"><span class="num">Artifact ${esc(a.id)}</span>${badge(a)}</div>`;

  const viewBtn = a => a.link ? `<a class="btn" href="${safeUrl(a.link)}">View artifact</a>` : "";

  // reflection is a string, or a list of dated entries: [{ date, text }]
  const dated = (label, date) => `<p class="label">${label}${date ? ` · ${esc(date)}` : ""}</p>`;
  const reflection = a => !a.reflection ? ""
    : Array.isArray(a.reflection)
      ? `<div class="stack">${a.reflection.map(r => `<div>${dated("Reflection", r.date)}<p>${esc(r.text)}</p></div>`).join("")}</div>`
      : `<div>${dated("Reflection")}<p>${esc(a.reflection)}</p></div>`;

  // Screenshot grid: [{ src, caption }]. Each image links to the full-size file.
  const shots = list => (list || []).length
    ? `<div class="gallery">${list.map(g => `
         <figure>
           <a href="${safeUrl(g.src)}"><img src="${safeUrl(g.src)}" alt="${esc(g.caption)}" loading="lazy"></a>
           <figcaption>${esc(g.caption)}</figcaption>
         </figure>`).join("")}</div>`
    : "";

  // Optional: progress is one update { date, items, gallery } or a list of them (newest first),
  // each shown as a dated "Update" with its own screenshots.
  const progress = a => [].concat(a.progress || [])
    .filter(u => (u.items || []).length)
    .map(u => `<div class="update">${dated("Update", u.date)}
         <ul class="ideas">${u.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>${shots(u.gallery)}</div>`)
    .join("");

  // Optional: video: { date, src, caption } — a demo clip, shown above the updates.
  const video = a => a.video && a.video.src
    ? `<div class="demo">${dated("Demo", a.video.date)}
         <video controls preload="metadata" playsinline src="${safeUrl(a.video.src)}">
           <a href="${safeUrl(a.video.src)}">Download the demo video</a>
         </video>${a.video.caption ? `<p class="caption">${esc(a.video.caption)}</p>` : ""}</div>`
    : "";

  // Optional: gallery: [{ src, caption }] for the card as a whole.
  const gallery = a => (a.gallery || []).length
    ? `<div>${dated("Current state")}${shots(a.gallery)}</div>`
    : "";

  function featureCard(a) {
    return `
      <article class="card feature">
        ${top(a)}
        <h3>${esc(a.title)}</h3>
        <div class="cols">
          <div><p class="label">What it is</p><p>${esc(a.description)}</p></div>
          ${reflection(a)}
        </div>
        ${video(a)}${progress(a)}${gallery(a)}
        ${a.link ? `<div class="foot">${viewBtn(a)}</div>` : ""}
      </article>`;
  }

  function plannedCard(a) {
    const ideas = (a.ideas || []).length
      ? `<div><p class="label">Ideas</p><ul class="ideas">${a.ideas.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`
      : "";
    const desc = a.description ? `<p>${esc(a.description)}</p>` : "";
    const refl = reflection(a);
    const foot = (a.link || a.reflection)
      ? (a.link ? `<div class="foot">${viewBtn(a)}</div>` : "")
      : '<div class="foot"><span class="slot">Link and reflection added when finished</span></div>';

    // In progress (has a reflection): full width like a completed card, but keeps the planned colors.
    if (a.reflection) return `
      <article class="card wide">
        ${top(a)}
        <h3>${esc(a.title)}</h3>
        <div class="cols">
          <div class="stack">${desc ? `<div><p class="label">What it is</p>${desc}</div>` : ""}${ideas}</div>
          ${refl}
        </div>
        ${video(a)}${progress(a)}${gallery(a)}
        ${foot}
      </article>`;

    return `
      <article class="card">
        ${top(a)}
        <h3>${esc(a.title)}</h3>
        ${desc}${ideas}${refl}${video(a)}${progress(a)}${gallery(a)}
        ${foot}
      </article>`;
  }

  document.getElementById("grid").innerHTML = ARTIFACTS
    .map(a => a.status === "complete" ? featureCard(a) : plannedCard(a))
    .join("");
})();
