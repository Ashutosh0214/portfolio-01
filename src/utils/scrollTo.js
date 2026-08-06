// Smooth scroll helper that accounts for a fixed header height.
export default function scrollToHash(hash) {
  if (!hash) return;
  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  const el = document.getElementById(id) || document.querySelector(`#${id}`);
  if (!el) return;

  const header = document.querySelector("header");
  const headerHeight = header ? header.offsetHeight : 0;
  const offset = 12; // small extra spacing so content isn't flush against the header
  const top = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - offset;

  window.scrollTo({ top, behavior: "smooth" });
}
