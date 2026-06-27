// ============= EDITE AQUI seus dados =============
const ME = {
  name: "Mateus Andrade",
  handle: "@MateuzAndrade",
  location: "Brasil",
  email: "mateus.nascimento.andrade@email.com",
  github: "https://github.com/mateuzandrade",
  linkedin: "https://www.linkedin.com/in/mateuzandrade",
  tagline:
    "Desenvolvedor backend focado em Java e Spring, com passagens pelo full stack via Thymeleaf — agora dando os primeiros passos no Angular.",
};

const ABOUT_ROWS = [
  ["Foco", "Backend Java / Spring"],
  ["Full stack", "Thymeleaf · Bootstrap"],
  ["Explorando", "Angular · TypeScript"],
  ["Localização", "Paraíba/" + ME.location],
];

const STACK = [
  { group: "Backend", items: ["Java", "Spring Boot", "Spring Security", "JPA / Hibernate","Async,Theads", "REST APIs"] },
  { group: "Java Versions", items: ["8","11","17","21"]},
  { group: "Full stack", items: ["Thymeleaf", "HTML", "CSS", "Bootstrap"] },
  { group: "Banco Dados", items: ["PostgreSQL", "Oracle 12c e 19c", "MariaDB", "Mysql"] },
  { group: "Aprendendo", items: ["Angular", "TypeScript"] }
];

const PROJECTS = [
  {
    title: "API REST com Spring Boot",
    description:
      "API com autenticação JWT, camada de serviço bem definida e testes. Foco em arquitetura limpa.",
    tags: ["Java", "Spring Boot", "JWT", "PostgreSQL"],
    href: "https://github.com/mateuzandrade",
  },
  {
    title: "Aplicação Full Stack com Thymeleaf",
    description:
      "Sistema web server-side renderizado com Spring MVC e Thymeleaf, integrando formulários, validação e Bootstrap.",
    tags: ["Spring MVC", "Thymeleaf", "Bootstrap"],
    href: "https://github.com/mateuzandrade",
  },
  {
    title: "Primeiros passos em Angular",
    description:
      "Frontend consumindo APIs em Spring, explorando componentes, services e roteamento.",
    tags: ["Angular", "TypeScript", "RxJS"],
    href: "https://github.com/mateuzandrade",
  },
];

// ============= Render =============
const HREF_MAP = { email: `mailto:${ME.email}`, github: ME.github, linkedin: ME.linkedin };

document.querySelectorAll("[data-me]").forEach((el) => {
  el.textContent = ME[el.dataset.me] || "";
});
document.querySelectorAll("[data-me-href]").forEach((el) => {
  el.setAttribute("href", HREF_MAP[el.dataset.meHref] || "#");
});

document.querySelector(".about-rows").innerHTML = ABOUT_ROWS
  .map(([k, v]) => `<div class="row"><dt>${k}</dt><dd>${v}</dd></div>`)
  .join("");

document.getElementById("stack-grid").innerHTML = STACK
  .map(
    (g) => `
    <div class="stack-card">
      <h3>${g.group}</h3>
      <ul>${g.items.map((i) => `<li>${i}</li>`).join("")}</ul>
    </div>`
  )
  .join("");

document.getElementById("projects").innerHTML = PROJECTS
  .map(
    (p, i) => `
    <li>
      <a href="${p.href}" target="_blank" rel="noreferrer">
        <span class="proj-num">0${i + 1}</span>
        <div class="proj-body">
          <h3>${p.title}<span class="arrow">↗</span></h3>
          <p>${p.description}</p>
          <div class="proj-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
        </div>
      </a>
    </li>`
  )
  .join("");

const ICONS = {
  Email: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/></svg>',
  GitHub: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.8 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2 1-.3 2-.4 3-.4s2 .1 3 .4c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.5-1.5 7.8-5.8 7.8-10.9C23.5 5.7 18.3.5 12 .5Z"/></svg>',
  LinkedIn: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3v10Zm-1.5-11.4a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.3c0-3.2-3.5-2.9-3.5 0V19h-3V9h3v1.8c1.4-2.6 6.5-2.8 6.5 2.5V19Z"/></svg>',
};

const contacts = [
  { label: "Email", value: ME.email, href: `mailto:${ME.email}` },
  { label: "GitHub", value: ME.github.replace("https://", ""), href: ME.github },
  { label: "LinkedIn", value: ME.linkedin.replace("https://", ""), href: ME.linkedin },
];

document.getElementById("contact-list").innerHTML = contacts
  .map(
    (c) => `
    <a class="contact-link" href="${c.href}" target="_blank" rel="noreferrer">
      <div style="display:flex; align-items:center; gap:12px;">
        <span class="ic">${ICONS[c.label]}</span>
        <div>
          <p class="lbl">${c.label}</p>
          <p class="val">${c.value}</p>
        </div>
      </div>
      <span class="ic">↗</span>
    </a>`
  )
  .join("");

document.getElementById("year").textContent = new Date().getFullYear();
