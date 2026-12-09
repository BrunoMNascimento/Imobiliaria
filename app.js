
const grid = document.getElementById("property-grid");
const empty = document.getElementById("empty-state");
const count = document.getElementById("result-count");

const money = value =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0
  }).format(value || 0);

function render(list) {
  grid.innerHTML = "";
  count.textContent = list.length + " imóveis encontrados";
  empty.hidden = list.length !== 0;

  list.forEach(p => {
    const card = document.createElement("article");
    card.className = "property-card";

    card.innerHTML = `
      <div class="property-photo">
        ${p.image ? `<img src="${p.image}" alt="${p.title}">` : "Foto do imóvel"}
        <span class="property-tag">${p.type}</span>
      </div>
      <div class="property-info">
        <p class="property-location">${p.neighborhood} · ${p.city}/${p.state}</p>
        <h3>${p.title}</h3>
        <p class="property-price">${money(p.price)}</p>
        <div class="property-meta">
          <span>${p.area}</span>
          <span>${p.bedrooms || 0} quartos</span>
          <span>${p.parking || 0} vagas</span>
        </div>
        <a class="property-link" href="${whatsappLink(p)}">
          Tenho interesse →
        </a>
      </div>
    `;

    grid.appendChild(card);
  });
}

function whatsappLink(p) {
  const number = (broker.whatsapp || "").replace(/\D/g, "");
  const message = encodeURIComponent(
    "Olá! Tenho interesse no imóvel " + p.title
  );

  return number
    ? `https://wa.me/${number}?text=${message}`
    : "#contato";
}

document.getElementById("search-form").addEventListener("submit", e => {
  e.preventDefault();

  const location = document.getElementById("search-location")
    .value.toLowerCase();

  const type = document.getElementById("search-type").value;

  const filtered = properties.filter(p => {
    const place = `${p.city} ${p.state} ${p.neighborhood}`.toLowerCase();
    return (!location || place.includes(location)) &&
           (!type || p.type === type);
  });

  render(filtered);
});

document.getElementById("year").textContent =
  new Date().getFullYear();

const phone = (broker.whatsapp || "").replace(/\D/g, "");

document.getElementById("main-whatsapp").href =
  phone ? `https://wa.me/${phone}` : "#contato";

document.getElementById("creci-label").textContent =
  broker.creci ? "CRECI: " + broker.creci : "";

render(properties);
