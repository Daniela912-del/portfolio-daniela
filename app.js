const projects = [
  {
    title: "Envio de Cupons",
    description: "Sistema para gerenciamento de clientes, cupons promocionais e registro de envios.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Docker"],
    image: "assets/cupons.jpeg",
    repo: "Java-envio-de-cupons"
  },
  {
    title: "Reserva de Mesas · Bella Massa",
    description: "Aplicação web para apresentar o restaurante e receber solicitações de reserva com data e horário.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Docker"],
    image: "assets/bella-massa.jpeg",
    repo: "Sistema-de-Reserva-de-Mesas"
  },
  {
    title: "URL Shortener",
    description: "API REST para criação e gerenciamento de URLs encurtadas com persistência em PostgreSQL.",
    tags: ["TypeScript", "Fastify", "Prisma", "PostgreSQL"],
    repo: "fastify-url-shortener"
  },
  {
    title: "Cardápio Digital · Graniatta Café",
    description: "Cardápio interativo de cafeteria desenvolvido com componentes React.",
    tags: ["React", "JavaScript", "Bootstrap"],
    image: "assets/cafe.jpeg",
    repo: "Card-pio-_digital_interativo-"
  },
  {
    title: "Casa de Repouso",
    description: "Site responsivo para apresentar os serviços e as informações de uma casa de repouso.",
    tags: ["HTML5", "CSS3", "Bootstrap"],
    image: "assets/casa-repouso.jpeg",
    repo: "Site-para-casa-de-repouso"
  },
  {
    title: "Escritório de Advocacia",
    description: "Site institucional responsivo para apresentação de um escritório de advocacia.",
    tags: ["HTML5", "CSS3"],
    image: "assets/advocacia.jpeg",
    repo: "escritorio-advocacia-html-css"
  },
  {
    title: "Manutenção de Loja Virtual",
    description: "Projeto freelancer pela 99Freelas para tratar um problema na sacola de compras de uma loja de roupas. Julho a agosto de 2024.",
    tags: ["WordPress", "WooCommerce", "Desenvolvimento Web"],
    visual: "WordPress · WooCommerce",
    url: "https://www.99freelas.com.br/project/resolver-problema-de-sacola-de-compras-em-site-567984",
    linkLabel: "Ver projeto na 99Freelas ↗"
  }
];

const grid = document.querySelector("#project-grid");
const preview = document.querySelector("#preview");
const previewImage = document.querySelector("#preview-image");
let previewTrigger = null;

function createProject(project, index) {
  const card = document.createElement("article");
  card.className = "project";
  const number = document.createElement("span");
  number.className = "project-number";
  number.textContent = `PROJETO ${String(index + 1).padStart(2, "0")}`;
  card.append(number);

  if (project.image) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "project-visual";
    button.setAttribute("aria-label", `Ampliar imagem de ${project.title}`);
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = `Captura de ${project.title}`;
    image.loading = "lazy";
    button.append(image);
    button.addEventListener("click", () => {
      previewTrigger = button;
      document.querySelector("#preview-title").textContent = project.title;
      previewImage.src = project.image;
      previewImage.alt = image.alt;
      preview.showModal();
    });
    card.append(button);
  } else {
    const visual = document.createElement("div");
    visual.className = "project-visual";
    visual.setAttribute("aria-hidden", "true");
    const diagram = document.createElement("div");
    diagram.className = "diagram";
    diagram.textContent = project.visual || "URL → API → SQL";
    visual.append(diagram);
    card.append(visual);
  }

  const title = document.createElement("h3");
  title.textContent = project.title;
  const description = document.createElement("p");
  description.textContent = project.description;
  const tags = document.createElement("div");
  tags.className = "tags";
  project.tags.forEach(tag => {
    const label = document.createElement("span");
    label.textContent = tag;
    tags.append(label);
  });
  const link = document.createElement("a");
  link.className = "button";
  link.href = project.url || `https://github.com/Daniela912-del/${project.repo}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = project.linkLabel || "Ver repositório ↗";
  card.append(title, description, tags, link);
  return card;
}

projects.forEach((project, index) => grid.append(createProject(project, index)));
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
