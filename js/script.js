// ===== Configuração =====
const WHATSAPP_NUMBER = "5527995143623"; // 55 (Brasil) + 27 (DDD) + número

// Serviços: edite aqui nomes, tempos e valores
const SERVICES = {
  Cabelo: [
    { name: "Corte", time: "40min", price: 60 },
    { name: "Corte Infantil", time: "30min", price: 45 },
    { name: "Pezinho / Acabamento", time: "15min", price: 20 },
  ],
  Barba: [
    { name: "Barba", time: "40min", price: 60 },
    { name: "Barba Terapia (toalha quente)", time: "50min", price: 75 },
    { name: "Sobrancelha", time: "10min", price: 20 },
  ],
  Combos: [
    { name: "Corte e Barba", time: "1h", price: 120 },
    { name: "Corte, Barba e Sobrancelha", time: "1h10min", price: 130 },
  ],
};

// ===== Helpers =====
const formatPrice = (value) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const whatsappLink = (service) => {
  const msg = service
    ? `Olá, Barbearia Bruna! Gostaria de agendar: ${service.name} (${service.time} - ${formatPrice(service.price)}). Quais horários estão disponíveis?`
    : "Olá, Barbearia Bruna! Gostaria de agendar um horário.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
};

// ===== Modo claro / escuro =====
const root = document.documentElement;
const themeBtn = document.querySelector(".theme-toggle");

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("tema", next); } catch (e) {}
});

// ===== Abas de serviços =====
const tabsEl = document.querySelector(".tabs");
const gridEl = document.getElementById("services-grid");

function renderServices(category) {
  gridEl.innerHTML = "";
  SERVICES[category].forEach((service, i) => {
    const card = document.createElement("article");
    card.className = "card";
    card.style.animationDelay = `${i * 60}ms`;

    const title = document.createElement("h3");
    title.className = "card__title";
    title.textContent = service.name;

    const time = document.createElement("p");
    time.className = "card__time";
    time.textContent = `⏱ ${service.time}`;

    const price = document.createElement("p");
    price.className = "card__price";
    price.textContent = formatPrice(service.price);

    const btn = document.createElement("a");
    btn.className = "btn card__btn";
    btn.textContent = "Agendar";
    btn.href = whatsappLink(service);
    btn.target = "_blank";
    btn.rel = "noopener";

    card.append(title, time, price, btn);
    gridEl.appendChild(card);
  });
}

Object.keys(SERVICES).forEach((category, i) => {
  const tab = document.createElement("button");
  tab.type = "button";
  tab.className = "tab" + (i === 0 ? " is-active" : "");
  tab.textContent = category;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-selected", String(i === 0));
  tab.addEventListener("click", () => {
    tabsEl.querySelectorAll(".tab").forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    renderServices(category);
  });
  tabsEl.appendChild(tab);
});

renderServices(Object.keys(SERVICES)[0]);

// ===== Links gerais de WhatsApp =====
document.querySelectorAll(".js-whatsapp").forEach((el) => {
  el.href = whatsappLink();
  el.target = "_blank";
  el.rel = "noopener";
});

// ===== Menu mobile =====
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// ===== Header com sombra ao rolar =====
const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
});

// ===== Ano no rodapé =====
document.getElementById("ano").textContent = new Date().getFullYear();
