// Homepage behaviour. Everything works without it: anchors, tel:/mailto:, the details list and the checklist are native.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Mobile menu */
const menu = document.getElementById("menu");
const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
const closeBtn = document.querySelector<HTMLButtonElement>("[data-menu-close]");
function setMenu(open: boolean) {
  if (!menu || !openBtn) return;
  menu.hidden = !open;
  openBtn.setAttribute("aria-expanded", String(open));
  document.documentElement.style.overflow = open ? "hidden" : "";
  if (open) menu.querySelector<HTMLElement>("[data-menu-link]")?.focus();
  else openBtn.focus();
}
openBtn?.addEventListener("click", () => setMenu(true));
closeBtn?.addEventListener("click", () => setMenu(false));
menu?.addEventListener("click", (e) => {
  const link = (e.target as HTMLElement).closest("a");
  if (link) { menu.hidden = true; openBtn?.setAttribute("aria-expanded", "false"); document.documentElement.style.overflow = ""; }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu && !menu.hidden) setMenu(false);
  if (e.key === "Tab" && menu && !menu.hidden) {
    const f = Array.from(menu.querySelectorAll<HTMLElement>("a[href], button"));
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
window.matchMedia("(min-width: 1025px)").addEventListener("change", (m) => { if (m.matches && menu && !menu.hidden) setMenu(false); });

/* Effect 2: course picker. Matching rows turn yellow and move up (FLIP); DOM order follows, so focus order = visual order. */
const picker = document.querySelector<HTMLElement>("[data-picker]");
const list = document.querySelector<HTMLElement>("[data-courses]");
if (picker && list) {
  picker.hidden = false;
  const rows = Array.from(list.children) as HTMLElement[];
  const status = picker.querySelector<HTMLElement>("[data-picker-status]");
  const reset = picker.querySelector<HTMLButtonElement>("[data-pick-reset]");
  const buttons = Array.from(picker.querySelectorAll<HTMLButtonElement>("[data-pick]"));
  const apply = (key: string | null) => {
    const before = new Map(rows.map((r) => [r, r.getBoundingClientRect().top]));
    const match = key ? rows.filter((r) => (r.dataset.fits || "").split(" ").includes(key)) : [];
    const rest = rows.filter((r) => !match.includes(r));
    [...match, ...rest].forEach((r) => list.appendChild(r));
    rows.forEach((r) => { r.classList.toggle("is-match", match.includes(r)); r.classList.toggle("is-dim", !!key && !match.includes(r)); });
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.pick === key)));
    if (reset) reset.hidden = !key;
    if (status) status.textContent = key ? `Підходять: ${match.map((r) => r.querySelector("h3")?.textContent).join(", ")}. Вони тепер перші в списку.` : "Показано всі курси в звичайному порядку.";
    if (reduce) return;
    for (const r of rows) {
      const dy = (before.get(r) ?? 0) - r.getBoundingClientRect().top;
      if (!dy) continue;
      r.animate([{ transform: `translateY(${dy}px)` }, { transform: "translateY(0)" }], { duration: 320, easing: "cubic-bezier(.2,.7,.2,1)" });
    }
  };
  buttons.forEach((b) => b.addEventListener("click", () => apply(b.getAttribute("aria-pressed") === "true" ? null : b.dataset.pick || null)));
  reset?.addEventListener("click", () => { apply(null); buttons[0]?.focus(); });
}

/* Effect 3: draw the road once it is in view. */
const road = document.querySelector<HTMLElement>("[data-draw]");
if (road) {
  if (reduce || !("IntersectionObserver" in window)) road.classList.add("is-drawn");
  else {
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { road.classList.add("is-drawn"); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(road);
  }
}

/* Effect 5: mobile call bar after the first screen, hidden over #kontakty. */
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const hero = document.getElementById("top");
const contact = document.getElementById("kontakty");
if (bar && hero && contact && "IntersectionObserver" in window) {
  let pastHero = false, atContact = false;
  bar.classList.add("is-armed");
  requestAnimationFrame(() => requestAnimationFrame(() => bar.classList.add("is-ready")));
  const sync = () => bar.classList.toggle("is-shown", pastHero && !atContact);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; sync(); }).observe(hero);
  new IntersectionObserver(([e]) => { atContact = e.isIntersecting; sync(); }).observe(contact);
} else bar?.classList.add("is-shown");

/* Copy number (desktop helper). */
const copy = document.querySelector<HTMLButtonElement>("[data-copy]");
const copyStatus = document.querySelector<HTMLElement>("[data-copy-status]");
if (copy && navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy || "");
      if (copyStatus) copyStatus.textContent = "Номер скопійовано";
    } catch {
      if (copyStatus) copyStatus.textContent = "Не вдалося скопіювати: наберіть 073 073-90-09";
    }
  });
}
