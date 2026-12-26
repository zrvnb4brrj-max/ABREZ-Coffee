const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let lang = "ar", cat = "all";
const L = () => lang === "ar" ? 0 : 1;
const card = ([, img, name, desc, price]) => `<article><div class="ph"><img src="assets/menu/${img}.jpg" alt="${name[L()]}" loading="lazy" onerror="this.remove()"></div>
<h3>${name[L()]}</h3><p>${desc[L()]}</p><b>${price} ${L() ? "SAR" : "ر.س"}</b></article>`;

function render() {
  $("#filters").innerHTML = [["all", ["الكل", "All"]], ...Object.entries(CATS)]
    .map(([k, v]) => `<button data-c="${k}" aria-pressed="${k === cat}">${v[L()]}</button>`).join("");
  $("#items").innerHTML = MENU.filter(m => cat === "all" || m[0] === cat).map(card).join("");
  $("#sweetItems").innerHTML = SWEETS.map(card).join("");
  $("#address").textContent = CONFIG.address[L()];
  const c = CONFIG;
  $("#links").innerHTML = [c.whatsapp && [`https://wa.me/${c.whatsapp}`, "WhatsApp"], c.email && [`mailto:${c.email}`, "Email"], c.instagram && [`https://instagram.com/${c.instagram}`, "Instagram"]]
    .filter(Boolean).map(([h, t]) => `<a href="${h}" target="_blank" rel="noopener">${t}</a>`).join(" ");
}
$("#filters").onclick = e => {
  if (!e.target.dataset.c) return;
  cat = e.target.dataset.c; render();
  window.gsap?.from("#items article", { y: 24, opacity: 0, stagger: .06, clearProps: "all" });
  window.ScrollTrigger?.refresh();
};
function translate() {
  document.documentElement.lang = lang;
  document.documentElement.dir = L() ? "ltr" : "rtl";
  $$("[data-en]").forEach(el => { el.dataset.ar ??= el.innerHTML; el.innerHTML = L() ? el.dataset.en : el.dataset.ar; });
  $$("[data-ph]").forEach(el => el.placeholder = el.dataset.ph.split("|")[L()]);
  $("#lang").textContent = L() ? "عربي" : "EN";
  render();
  window.ScrollTrigger?.refresh();
}
$("#lang").onclick = () => { lang = L() ? "ar" : "en"; translate(); };
$("#burger").onclick = () => $("#burger").setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
$("#nav").onclick = () => $("#nav").classList.remove("open");

$("#shots").innerHTML = GALLERY.map(n => `<button aria-label="${n}"><img src="assets/gallery/${n}.jpg" alt="" loading="lazy" onerror="this.remove()"></button>`).join("");
$("#shots").onclick = e => {
  const img = e.target.closest("button")?.querySelector("img");
  if (img) { $("#box img").src = img.src; $("#box").showModal(); }
};
$("#map").src = `https://maps.google.com/maps?q=${encodeURIComponent(CONFIG.mapQuery)}&output=embed`;
$("#directions").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapQuery)}`;
$("#form").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target), text = encodeURIComponent(`${f.get("n")}: ${f.get("m")}`);
  if (CONFIG.whatsapp) window.open(`https://wa.me/${CONFIG.whatsapp}?text=${text}`, "_blank");
  else if (CONFIG.email) location.href = `mailto:${CONFIG.email}?subject=ABREZ&body=${text}`;
  else alert(L() ? "Add a WhatsApp number or email in js/data.js" : "أضف رقم واتساب أو بريداً في js/data.js");
};
translate();
