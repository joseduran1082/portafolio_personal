// ---------- Tema claro / oscuro ----------
const root = document.documentElement;
document.getElementById("themeBtn").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("tema", next);
});

// ---------- Reloj de Terrassa ----------
const clock = document.getElementById("clock");
const clockSub = document.getElementById("clockSub");
const hm = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit", hour12: false });
const hourOnly = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", hour: "numeric", hour12: false });
function tick() {
  const now = new Date();
  clock.textContent = hm.format(now);
  const h = Number(hourOnly.format(now));
  clockSub.textContent = h >= 8 && h < 18 ? "Terrassa · en horario laboral" : h >= 18 && h < 23 ? "Terrassa · programando" : "Terrassa · descansando";
}
tick();
setInterval(tick, 10000);

document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Cabecera con borde al hacer scroll ----------
const header = document.querySelector(".header");
const navLinks = [...document.querySelectorAll(".nav a")];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));
function onScroll() {
  header.classList.toggle("scrolled", scrollY > 10);
  let current = null;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
  navLinks.forEach((a, i) => a.classList.toggle("active", i === current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Aparición escalonada ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const siblings = [...e.target.parentElement.children].filter((c) => c.classList.contains("reveal"));
    e.target.style.transitionDelay = `${Math.min(siblings.indexOf(e.target), 5) * 70}ms`;
    e.target.classList.add("visible");
    io.unobserve(e.target);
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---------- Luz que sigue al ratón (el CSS solo la muestra en modo oscuro) ----------
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  let frame = null, last = null, card = null;
  const glowSel = ".tile, .featured, .pcard, .stack-col";
  addEventListener("pointermove", (e) => {
    last = e;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      root.style.setProperty("--mx", `${last.clientX}px`);
      root.style.setProperty("--my", `${last.clientY}px`);
      root.style.setProperty("--glow", "1");
      const target = last.target.closest?.(glowSel);
      if (card && card !== target) { card.style.removeProperty("--x"); card.style.removeProperty("--y"); }
      card = target;
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--x", `${last.clientX - r.left}px`);
        card.style.setProperty("--y", `${last.clientY - r.top}px`);
      }
    });
  }, { passive: true });
  document.addEventListener("pointerleave", () => root.style.setProperty("--glow", "0"));
}
