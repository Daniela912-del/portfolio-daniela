const preview = document.querySelector("#preview");
const previewImage = document.querySelector("#preview-image");
let previewTrigger = null;

document.querySelectorAll("[data-preview]").forEach(button => {
  button.addEventListener("click", () => {
    previewTrigger = button;
    document.querySelector("#preview-title").textContent = button.dataset.title;
    previewImage.src = button.dataset.preview;
    previewImage.alt = "Captura de " + button.dataset.title;
    preview.showModal();
  });
});

document.querySelector("#close-preview").addEventListener("click", () => preview.close());
preview.addEventListener("click", event => {
  if (event.target === preview) preview.close();
});
preview.addEventListener("close", () => {
  previewImage.removeAttribute("src");
  previewTrigger?.focus();
});

const stage = document.querySelector("#portrait-stage");
const portrait = document.querySelector("#portrait");
const motionButton = document.querySelector("#motion-toggle");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(pointer: fine)");

motionButton.addEventListener("click", () => {
  const playing = stage.classList.toggle("is-playing");
  motionButton.setAttribute("aria-pressed", String(playing));
  motionButton.textContent = playing ? "Ⅱ Pausar moldura" : "✦ Animar moldura";
  portrait.style.transform = "";
});

stage.addEventListener("pointermove", event => {
  if (!finePointer.matches || reducedMotion.matches || stage.classList.contains("is-playing")) return;
  const bounds = stage.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  portrait.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 16}deg)`;
});
stage.addEventListener("pointerleave", () => { portrait.style.transform = ""; });

document.querySelector("#view-cv").addEventListener("click", event => {
  const href = event.currentTarget.getAttribute("href");
  if (!href.startsWith("data:application/pdf;base64,")) return;
  event.preventDefault();
  const bytes = Uint8Array.from(atob(href.split(",")[1]), character => character.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  window.open(url, "_blank", "noopener");
  setTimeout(() => URL.revokeObjectURL(url), 120000);
});


const navLinks = [...document.querySelectorAll('nav a[href^="#"]')];
const navSections = navLinks.map(link => document.querySelector(link.getAttribute("href")));
function updateNavLocation() {
  let current = -1;
  navSections.forEach((section, index) => {
    if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.3) current = index;
  });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = navLinks.length - 1;
  navLinks.forEach((link, index) => {
    if (index === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
let navFramePending = false;
window.addEventListener("scroll", () => {
  if (navFramePending) return;
  navFramePending = true;
  requestAnimationFrame(() => { updateNavLocation(); navFramePending = false; });
}, { passive: true });
window.addEventListener("resize", updateNavLocation);
updateNavLocation();
