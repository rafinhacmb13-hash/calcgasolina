const STORAGE_KEY_ROUTES = "painelRotasCombustivel.routes.v1";
const STORAGE_KEY_SETTINGS = "painelRotasCombustivel.settings.v1";

const DEFAULT_SETTINGS = {
  origin: "Rua São Pedro, São Francisco de Assis, Camboriú - SC, 88340-608",
  consumption: 8.5,
  fuelPrice: 6.2,
  margin: 15,
  minFee: 25,
  tripMode: "round",
  tripQty: 1,
};

const DEFAULT_ROUTES = [
  // Camboriú
  { id: "camboriu-sao-francisco", city: "Camboriú", name: "São Francisco de Assis", km: 0.8, note: "Ponto de partida / entorno do CEP 88340-608" },
  { id: "camboriu-areias", city: "Camboriú", name: "Areias", km: 2.2, note: "Base próxima" },
  { id: "camboriu-centro", city: "Camboriú", name: "Centro", km: 3.4, note: "Acesso urbano" },
  { id: "camboriu-lidia-duarte", city: "Camboriú", name: "Lídia Duarte", km: 4.0, note: "Acesso urbano" },
  { id: "camboriu-cedro", city: "Camboriú", name: "Cedro", km: 4.7, note: "Ajustar conforme rua" },
  { id: "camboriu-monte-alegre", city: "Camboriú", name: "Monte Alegre", km: 5.3, note: "Distrito / região de Monte Alegre" },
  { id: "camboriu-tabuleiro", city: "Camboriú", name: "Tabuleiro", km: 5.8, note: "Monte Alegre" },
  { id: "camboriu-varzea-ranchinho", city: "Camboriú", name: "Várzea do Ranchinho", km: 6.6, note: "Divisa / região norte" },
  { id: "camboriu-santa-regina", city: "Camboriú", name: "Santa Regina", km: 7.4, note: "Ajustar rota conforme acesso" },
  { id: "camboriu-rio-pequeno", city: "Camboriú", name: "Rio Pequeno", km: 8.3, note: "Rota com variação por estrada" },

  // Balneário Camboriú
  { id: "bc-municipios", city: "Balneário Camboriú", name: "Dos Municípios", km: 5.0, note: "Entrada por Camboriú / BC" },
  { id: "bc-vila-real", city: "Balneário Camboriú", name: "Vila Real", km: 5.6, note: "Região próxima a Camboriú" },
  { id: "bc-jardim-iate", city: "Balneário Camboriú", name: "Jardim Iate Clube", km: 6.0, note: "Próximo à Barra" },
  { id: "bc-estados", city: "Balneário Camboriú", name: "Dos Estados", km: 7.0, note: "Região central" },
  { id: "bc-barra", city: "Balneário Camboriú", name: "Da Barra", km: 7.2, note: "Bairro da Barra" },
  { id: "bc-sao-judas", city: "Balneário Camboriú", name: "São Judas Tadeu", km: 7.6, note: "Região sul / Barra" },
  { id: "bc-nova-esperanca", city: "Balneário Camboriú", name: "Nova Esperança", km: 7.8, note: "Região sul" },
  { id: "bc-centro", city: "Balneário Camboriú", name: "Centro", km: 8.2, note: "Praia Central / área central" },
  { id: "bc-nacoes", city: "Balneário Camboriú", name: "Das Nações", km: 8.7, note: "Região norte-central" },
  { id: "bc-pioneiros", city: "Balneário Camboriú", name: "Dos Pioneiros", km: 9.5, note: "Orla norte" },
  { id: "bc-aririba", city: "Balneário Camboriú", name: "Ariribá", km: 10.6, note: "Região norte" },
  { id: "bc-praia-amores", city: "Balneário Camboriú", name: "Praia dos Amores", km: 12.2, note: "Divisa com Itajaí" },
  { id: "bc-varzea-ranchinho", city: "Balneário Camboriú", name: "Várzea do Ranchinho", km: 12.9, note: "Extremo norte / divisa" },
  { id: "bc-regiao-praias", city: "Balneário Camboriú", name: "Região das Praias", km: 14.8, note: "Base média para Interpraias" },
  { id: "bc-laranjeiras", city: "Balneário Camboriú", name: "Praia de Laranjeiras", km: 11.8, note: "Sub-região turística" },
  { id: "bc-taquaras", city: "Balneário Camboriú", name: "Taquaras", km: 15.2, note: "Sub-região da Região das Praias" },
  { id: "bc-estaleiro", city: "Balneário Camboriú", name: "Estaleiro", km: 17.8, note: "Sub-região da Região das Praias" },
  { id: "bc-estaleirinho", city: "Balneário Camboriú", name: "Estaleirinho", km: 19.5, note: "Sub-região da Região das Praias" },

  // Itajaí
  { id: "itajai-praia-brava", city: "Itajaí", name: "Praia Brava", km: 15.8, note: "Região estratégica próxima a BC" },
  { id: "itajai-ressacada", city: "Itajaí", name: "Ressacada", km: 20.8, note: "Entrada sul de Itajaí" },
  { id: "itajai-fazendinha", city: "Itajaí", name: "Fazendinha", km: 21.6, note: "Região urbana" },
  { id: "itajai-fazenda", city: "Itajaí", name: "Fazenda", km: 22.5, note: "Próximo ao centro / litoral" },
  { id: "itajai-sao-judas", city: "Itajaí", name: "São Judas", km: 23.0, note: "Região urbana" },
  { id: "itajai-vila-operaria", city: "Itajaí", name: "Vila Operária", km: 24.0, note: "Região central" },
  { id: "itajai-dom-bosco", city: "Itajaí", name: "Dom Bosco", km: 24.3, note: "Região urbana" },
  { id: "itajai-centro", city: "Itajaí", name: "Centro", km: 25.0, note: "Centro de Itajaí" },
  { id: "itajai-cabecudas", city: "Itajaí", name: "Cabeçudas", km: 25.8, note: "Litoral / acesso específico" },
  { id: "itajai-marui", city: "Itajaí", name: "Marui", km: 26.0, note: "Ajustar conforme rota" },
  { id: "itajai-sao-vicente", city: "Itajaí", name: "São Vicente", km: 26.2, note: "Região urbana" },
  { id: "itajai-cidade-nova", city: "Itajaí", name: "Cidade Nova", km: 27.0, note: "Região urbana" },
  { id: "itajai-sao-joao", city: "Itajaí", name: "São João", km: 27.4, note: "Região urbana" },
  { id: "itajai-barra-rio", city: "Itajaí", name: "Barra do Rio", km: 28.3, note: "Região portuária" },
  { id: "itajai-baia", city: "Itajaí", name: "Baia", km: 28.7, note: "Localidade / bairro" },
  { id: "itajai-murta", city: "Itajaí", name: "Murta", km: 29.0, note: "Região oeste / acesso variável" },
  { id: "itajai-canhanduba", city: "Itajaí", name: "Canhanduba", km: 29.4, note: "Acesso por interior" },
  { id: "itajai-carvalho", city: "Itajaí", name: "Carvalho", km: 30.0, note: "Ajustar conforme rua" },
  { id: "itajai-cordeiros", city: "Itajaí", name: "Cordeiros", km: 30.5, note: "Região com muitas ruas / validar destino" },
  { id: "itajai-espinheiros", city: "Itajaí", name: "Espinheiros", km: 32.2, note: "Região norte/oeste" },
  { id: "itajai-arraial-cunhas", city: "Itajaí", name: "Arraial dos Cunhas", km: 33.0, note: "Localidade" },
  { id: "itajai-sao-roque", city: "Itajaí", name: "São Roque", km: 34.0, note: "Localidade / bairro" },
  { id: "itajai-salseiros", city: "Itajaí", name: "Salseiros", km: 34.5, note: "Região BR / logística" },
  { id: "itajai-itaipava", city: "Itajaí", name: "Itaipava", km: 35.2, note: "Região interior / industrial" },
  { id: "itajai-paciencia", city: "Itajaí", name: "Paciência", km: 36.0, note: "Localidade" },
  { id: "itajai-campeche", city: "Itajaí", name: "Campeche", km: 37.0, note: "Localidade" },
  { id: "itajai-brilhante-i", city: "Itajaí", name: "Brilhante I", km: 38.0, note: "Localidade" },
  { id: "itajai-brilhante-ii", city: "Itajaí", name: "Brilhante II", km: 39.0, note: "Localidade" },
  { id: "itajai-rio-meio", city: "Itajaí", name: "Rio do Meio", km: 39.4, note: "Localidade" },
  { id: "itajai-limoeiro", city: "Itajaí", name: "Limoeiro", km: 40.0, note: "Localidade" },
  { id: "itajai-km12", city: "Itajaí", name: "Quilômetro 12", km: 42.0, note: "Povoado / localidade" },
  { id: "itajai-area-rural", city: "Itajaí", name: "Área Rural de Itajaí", km: 45.0, note: "Usar como base inicial; confirmar endereço exato" },
  { id: "itajai-balneario-santa-clara", city: "Itajaí", name: "Balneário Santa Clara", km: 24.8, note: "Bairro/localidade da base postal" },
];

let routes = loadRoutes();
let settings = loadSettings();
let currentEditId = null;

const elements = {
  citySelect: document.getElementById("citySelect"),
  neighborhoodSelect: document.getElementById("neighborhoodSelect"),
  tripMode: document.getElementById("tripMode"),
  tripQty: document.getElementById("tripQty"),
  originInput: document.getElementById("originInput"),
  consumptionInput: document.getElementById("consumptionInput"),
  fuelPriceInput: document.getElementById("fuelPriceInput"),
  marginInput: document.getElementById("marginInput"),
  minFeeInput: document.getElementById("minFeeInput"),
  resultKm: document.getElementById("resultKm"),
  resultLiters: document.getElementById("resultLiters"),
  resultFuel: document.getElementById("resultFuel"),
  resultFee: document.getElementById("resultFee"),
  selectedCityPill: document.getElementById("selectedCityPill"),
  mapLink: document.getElementById("mapLink"),
  copyTextBtn: document.getElementById("copyTextBtn"),
  copyFeedback: document.getElementById("copyFeedback"),
  saveSettingsBtn: document.getElementById("saveSettingsBtn"),
  resetBtn: document.getElementById("resetBtn"),
  exportBtn: document.getElementById("exportBtn"),
  printBtn: document.getElementById("printBtn"),
  statsGrid: document.getElementById("statsGrid"),
  searchInput: document.getElementById("searchInput"),
  sortSelect: document.getElementById("sortSelect"),
  routesTable: document.getElementById("routesTable"),
  insightsList: document.getElementById("insightsList"),
  cityChart: document.getElementById("cityChart"),
  newCityInput: document.getElementById("newCityInput"),
  newNameInput: document.getElementById("newNameInput"),
  newDistanceInput: document.getElementById("newDistanceInput"),
  newNoteInput: document.getElementById("newNoteInput"),
  addRouteBtn: document.getElementById("addRouteBtn"),
  editModal: document.getElementById("editModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  editNameInput: document.getElementById("editNameInput"),
  editKmInput: document.getElementById("editKmInput"),
  editNoteInput: document.getElementById("editNoteInput"),
  saveRouteBtn: document.getElementById("saveRouteBtn"),
  deleteRouteBtn: document.getElementById("deleteRouteBtn"),
};

function loadRoutes() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_ROUTES));
    return Array.isArray(saved) && saved.length ? saved : structuredClone(DEFAULT_ROUTES);
  } catch (error) {
    console.warn("Não foi possível carregar rotas salvas.", error);
    return structuredClone(DEFAULT_ROUTES);
  }
}

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_SETTINGS));
    return { ...DEFAULT_SETTINGS, ...(saved || {}) };
  } catch (error) {
    console.warn("Não foi possível carregar configurações salvas.", error);
    return { ...DEFAULT_SETTINGS };
  }
}

function saveRoutes() {
  localStorage.setItem(STORAGE_KEY_ROUTES, JSON.stringify(routes));
}

function saveSettings() {
  localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
}

function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(value) || 0);
}

function formatKm(value) {
  return `${(Number(value) || 0).toFixed(1).replace(".", ",")} km`;
}

function formatLiters(value) {
  return `${(Number(value) || 0).toFixed(2).replace(".", ",")} L`;
}

function slugify(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getCities() {
  return [...new Set(routes.map((route) => route.city))].sort((a, b) => a.localeCompare(b, "pt-BR"));
}

function getSettingsFromForm() {
  return {
    origin: elements.originInput.value.trim() || DEFAULT_SETTINGS.origin,
    consumption: Math.max(Number(elements.consumptionInput.value) || DEFAULT_SETTINGS.consumption, 0.1),
    fuelPrice: Math.max(Number(elements.fuelPriceInput.value) || DEFAULT_SETTINGS.fuelPrice, 0),
    margin: Math.max(Number(elements.marginInput.value) || 0, 0),
    minFee: Math.max(Number(elements.minFeeInput.value) || 0, 0),
    tripMode: elements.tripMode.value,
    tripQty: Math.max(parseInt(elements.tripQty.value, 10) || 1, 1),
  };
}

function calculateRoute(route, customSettings = getSettingsFromForm()) {
  const multiplier = customSettings.tripMode === "round" ? 2 : 1;
  const qty = customSettings.tripQty || 1;
  const totalKm = route.km * multiplier * qty;
  const liters = totalKm / customSettings.consumption;
  const fuelCost = liters * customSettings.fuelPrice;
  const suggestedFee = Math.max(customSettings.minFee, fuelCost * (1 + customSettings.margin / 100));

  return {
    oneWayKm: route.km,
    totalKm,
    liters,
    fuelCost,
    suggestedFee,
  };
}

function getZone(route) {
  if (route.km <= 8) return { label: "Próximo", className: "zone-close" };
  if (route.km <= 20) return { label: "Médio", className: "zone-mid" };
  return { label: "Distante", className: "zone-far" };
}

function applySettingsToForm() {
  elements.originInput.value = settings.origin;
  elements.consumptionInput.value = settings.consumption;
  elements.fuelPriceInput.value = settings.fuelPrice;
  elements.marginInput.value = settings.margin;
  elements.minFeeInput.value = settings.minFee;
  elements.tripMode.value = settings.tripMode;
  elements.tripQty.value = settings.tripQty;
}

function populateCitySelect() {
  const selected = elements.citySelect.value;
  elements.citySelect.innerHTML = getCities()
    .map((city) => `<option value="${escapeHtml(city)}">${escapeHtml(city)}</option>`)
    .join("");

  if (selected && getCities().includes(selected)) {
    elements.citySelect.value = selected;
  } else {
    elements.citySelect.value = getCities()[0] || "";
  }
}

function populateNeighborhoodSelect() {
  const selectedCity = elements.citySelect.value;
  const previous = elements.neighborhoodSelect.value;
  const cityRoutes = routes
    .filter((route) => route.city === selectedCity)
    .sort((a, b) => a.km - b.km || a.name.localeCompare(b.name, "pt-BR"));

  elements.neighborhoodSelect.innerHTML = cityRoutes
    .map((route) => `<option value="${route.id}">${escapeHtml(route.name)} · ${formatKm(route.km)}</option>`)
    .join("");

  if (previous && cityRoutes.some((route) => route.id === previous)) {
    elements.neighborhoodSelect.value = previous;
  }
}

function renderMainResult() {
  const selectedRoute = routes.find((route) => route.id === elements.neighborhoodSelect.value) || routes[0];
  if (!selectedRoute) return;

  const calc = calculateRoute(selectedRoute);
  elements.resultKm.textContent = formatKm(calc.totalKm);
  elements.resultLiters.textContent = formatLiters(calc.liters);
  elements.resultFuel.textContent = formatCurrency(calc.fuelCost);
  elements.resultFee.textContent = formatCurrency(calc.suggestedFee);
  elements.selectedCityPill.textContent = selectedRoute.city;

  const destination = `${selectedRoute.name}, ${selectedRoute.city}, SC`;
  const origin = getSettingsFromForm().origin;
  elements.mapLink.href = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=driving`;
}

function getFilteredRoutes() {
  const query = elements.searchInput.value.trim().toLowerCase();
  const sort = elements.sortSelect.value;
  const activeSettings = getSettingsFromForm();

  let list = routes.filter((route) => {
    const haystack = `${route.city} ${route.name} ${route.note || ""}`.toLowerCase();
    return !query || haystack.includes(query);
  });

  const sorters = {
    city: (a, b) => a.city.localeCompare(b.city, "pt-BR") || a.km - b.km,
    distanceAsc: (a, b) => a.km - b.km,
    distanceDesc: (a, b) => b.km - a.km,
    costDesc: (a, b) => calculateRoute(b, activeSettings).fuelCost - calculateRoute(a, activeSettings).fuelCost,
  };

  return list.sort(sorters[sort] || sorters.city);
}

function renderTable() {
  const activeSettings = getSettingsFromForm();
  const list = getFilteredRoutes();

  elements.routesTable.innerHTML = list
    .map((route) => {
      const calc = calculateRoute(route, activeSettings);
      const zone = getZone(route);
      return `
        <tr>
          <td>${escapeHtml(route.city)}</td>
          <td>
            <strong>${escapeHtml(route.name)}</strong>
            <small>${escapeHtml(route.note || "")}</small>
          </td>
          <td><span class="zone-badge"><i class="dot ${zone.className}"></i>${zone.label}</span></td>
          <td>${formatKm(calc.oneWayKm)}</td>
          <td>${formatKm(calc.totalKm)}</td>
          <td>${formatLiters(calc.liters)}</td>
          <td>${formatCurrency(calc.fuelCost)}</td>
          <td><button class="action-link" type="button" data-edit-id="${route.id}">Ajustar KM</button></td>
        </tr>
      `;
    })
    .join("");

  if (!list.length) {
    elements.routesTable.innerHTML = `<tr><td colspan="8">Nenhum bairro encontrado para a busca atual.</td></tr>`;
  }

  elements.routesTable.querySelectorAll("[data-edit-id]").forEach((button) => {
    button.addEventListener("click", () => openEditModal(button.dataset.editId));
  });
}

function renderStats() {
  const activeSettings = getSettingsFromForm();
  const total = routes.length;
  const avgKm = routes.reduce((sum, route) => sum + route.km, 0) / Math.max(total, 1);
  const avgCost = routes.reduce((sum, route) => sum + calculateRoute(route, activeSettings).fuelCost, 0) / Math.max(total, 1);
  const farCount = routes.filter((route) => route.km > 20).length;
  const closest = [...routes].sort((a, b) => a.km - b.km)[0];

  const cards = [
    { label: "Bairros/localidades", value: total, caption: "Base cadastrada" },
    { label: "KM médio ida", value: formatKm(avgKm), caption: "Média geral" },
    { label: "Custo médio", value: formatCurrency(avgCost), caption: "Conforme configuração" },
    { label: "Rotas distantes", value: farCount, caption: "Acima de 20 km ida" },
  ];

  elements.statsGrid.innerHTML = cards
    .map((card) => `
      <article class="stat-card">
        <span>${card.label}</span>
        <strong>${card.value}</strong>
        <p>${card.caption}${closest ? "" : ""}</p>
      </article>
    `)
    .join("");
}

function renderInsights() {
  const activeSettings = getSettingsFromForm();
  const nearest = [...routes].sort((a, b) => a.km - b.km).slice(0, 4);
  const farthest = [...routes].sort((a, b) => b.km - a.km).slice(0, 4);
  const cities = getCities().map((city) => {
    const cityRoutes = routes.filter((route) => route.city === city);
    const avgKm = cityRoutes.reduce((sum, route) => sum + route.km, 0) / cityRoutes.length;
    const avgFuel = cityRoutes.reduce((sum, route) => sum + calculateRoute(route, activeSettings).fuelCost, 0) / cityRoutes.length;
    return { city, qty: cityRoutes.length, avgKm, avgFuel };
  });

  const bestCity = [...cities].sort((a, b) => a.avgKm - b.avgKm)[0];
  const mostExpensive = [...cities].sort((a, b) => b.avgFuel - a.avgFuel)[0];

  elements.insightsList.innerHTML = `
    <div class="insight-item">
      <span>Mais próximo</span>
      <strong>${nearest.map((route) => `${route.name} (${formatKm(route.km)})`).join(", ")}</strong>
      <p>Essas rotas tendem a ter menor custo de deslocamento.</p>
    </div>
    <div class="insight-item">
      <span>Mais distante</span>
      <strong>${farthest.map((route) => `${route.name} (${formatKm(route.km)})`).join(", ")}</strong>
      <p>Confirme o endereço exato antes de fechar preço nessas regiões.</p>
    </div>
    <div class="insight-item">
      <span>Melhor média</span>
      <strong>${bestCity ? bestCity.city : "-"}</strong>
      <p>Média de ${bestCity ? formatKm(bestCity.avgKm) : "0 km"} por trecho.</p>
    </div>
    <div class="insight-item">
      <span>Maior custo médio</span>
      <strong>${mostExpensive ? mostExpensive.city : "-"}</strong>
      <p>Custo médio calculado de ${mostExpensive ? formatCurrency(mostExpensive.avgFuel) : "R$ 0,00"} por atendimento.</p>
    </div>
  `;

  renderCityChart(cities);
}

function renderCityChart(cities) {
  const max = Math.max(...cities.map((item) => item.avgFuel), 1);
  elements.cityChart.innerHTML = cities
    .sort((a, b) => b.avgFuel - a.avgFuel)
    .map((item) => {
      const width = Math.max((item.avgFuel / max) * 100, 4);
      return `
        <div class="bar-row">
          <span>${escapeHtml(item.city)}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${width}%"></div></div>
          <strong>${formatCurrency(item.avgFuel)}</strong>
        </div>
      `;
    })
    .join("");
}

function renderAll() {
  populateCitySelect();
  populateNeighborhoodSelect();
  renderMainResult();
  renderStats();
  renderTable();
  renderInsights();
}

function openEditModal(id) {
  const route = routes.find((item) => item.id === id);
  if (!route) return;
  currentEditId = id;
  elements.editNameInput.value = `${route.name} · ${route.city}`;
  elements.editKmInput.value = route.km;
  elements.editNoteInput.value = route.note || "";
  elements.editModal.classList.add("open");
  elements.editModal.setAttribute("aria-hidden", "false");
  elements.editKmInput.focus();
}

function closeEditModal() {
  currentEditId = null;
  elements.editModal.classList.remove("open");
  elements.editModal.setAttribute("aria-hidden", "true");
}

function saveCurrentEdit() {
  const route = routes.find((item) => item.id === currentEditId);
  if (!route) return;
  route.km = Math.max(Number(elements.editKmInput.value) || 0, 0);
  route.note = elements.editNoteInput.value.trim();
  saveRoutes();
  closeEditModal();
  renderAll();
  showFeedback("KM atualizado com sucesso.");
}

function deleteCurrentRoute() {
  if (!currentEditId) return;
  const route = routes.find((item) => item.id === currentEditId);
  const isDefault = DEFAULT_ROUTES.some((item) => item.id === currentEditId);
  if (isDefault) {
    alert("Este item pertence à base inicial. Para remover, exporte a base e edite o arquivo app.js. Você pode ajustar o KM normalmente.");
    return;
  }
  const confirmed = confirm(`Excluir o destino ${route?.name || "selecionado"}?`);
  if (!confirmed) return;
  routes = routes.filter((item) => item.id !== currentEditId);
  saveRoutes();
  closeEditModal();
  renderAll();
  showFeedback("Destino removido.");
}

function addOrUpdateRoute() {
  const city = elements.newCityInput.value.trim();
  const name = elements.newNameInput.value.trim();
  const km = Number(elements.newDistanceInput.value);
  const note = elements.newNoteInput.value.trim();

  if (!city || !name || Number.isNaN(km) || km < 0) {
    alert("Informe cidade, bairro e KM válido para cadastrar.");
    return;
  }

  const id = `${slugify(city)}-${slugify(name)}`;
  const existing = routes.find((route) => route.id === id);

  if (existing) {
    existing.km = km;
    existing.note = note || existing.note;
  } else {
    routes.push({ id, city, name, km, note });
  }

  saveRoutes();
  elements.newNameInput.value = "";
  elements.newDistanceInput.value = "";
  elements.newNoteInput.value = "";
  renderAll();
  showFeedback(existing ? "Destino atualizado." : "Novo destino adicionado.");
}

function copySummary() {
  const selectedRoute = routes.find((route) => route.id === elements.neighborhoodSelect.value);
  if (!selectedRoute) return;
  const activeSettings = getSettingsFromForm();
  const calc = calculateRoute(selectedRoute, activeSettings);
  const modeText = activeSettings.tripMode === "round" ? "ida e volta" : "somente ida";
  const text = [
    `Resumo de deslocamento`,
    `Origem: ${activeSettings.origin}`,
    `Destino: ${selectedRoute.name} - ${selectedRoute.city}/SC`,
    `Viagem: ${modeText} · ${activeSettings.tripQty}x`,
    `KM total: ${formatKm(calc.totalKm)}`,
    `Gasolina estimada: ${formatLiters(calc.liters)}`,
    `Custo de combustível: ${formatCurrency(calc.fuelCost)}`,
    `Taxa sugerida: ${formatCurrency(calc.suggestedFee)}`,
  ].join("\n");

  navigator.clipboard
    .writeText(text)
    .then(() => showFeedback("Resumo copiado para a área de transferência."))
    .catch(() => {
      showFeedback("Não foi possível copiar automaticamente. Selecione e copie manualmente.");
      console.log(text);
    });
}

function exportCsv() {
  const activeSettings = getSettingsFromForm();
  const header = ["Cidade", "Bairro", "KM ida", "KM total", "Litros", "Custo combustível", "Taxa sugerida", "Observação"];
  const rows = routes
    .sort((a, b) => a.city.localeCompare(b.city, "pt-BR") || a.km - b.km)
    .map((route) => {
      const calc = calculateRoute(route, activeSettings);
      return [
        route.city,
        route.name,
        calc.oneWayKm.toFixed(1),
        calc.totalKm.toFixed(1),
        calc.liters.toFixed(2),
        calc.fuelCost.toFixed(2),
        calc.suggestedFee.toFixed(2),
        route.note || "",
      ];
    });

  const csv = [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(";"))
    .join("\n");

  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `rotas-combustivel-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function restoreDefaults() {
  const confirmed = confirm("Restaurar a base inicial? Ajustes salvos neste navegador serão apagados.");
  if (!confirmed) return;
  routes = structuredClone(DEFAULT_ROUTES);
  settings = { ...DEFAULT_SETTINGS };
  saveRoutes();
  saveSettings();
  applySettingsToForm();
  renderAll();
  showFeedback("Base inicial restaurada.");
}

function showFeedback(message) {
  elements.copyFeedback.textContent = message;
  window.clearTimeout(showFeedback.timeout);
  showFeedback.timeout = window.setTimeout(() => {
    elements.copyFeedback.textContent = "As distâncias são uma base operacional inicial e podem ser ajustadas no painel.";
  }, 3800);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function bindEvents() {
  elements.citySelect.addEventListener("change", () => {
    populateNeighborhoodSelect();
    renderMainResult();
  });

  elements.neighborhoodSelect.addEventListener("change", renderMainResult);

  [
    elements.tripMode,
    elements.tripQty,
    elements.consumptionInput,
    elements.fuelPriceInput,
    elements.marginInput,
    elements.minFeeInput,
    elements.originInput,
  ].forEach((input) => {
    input.addEventListener("input", () => {
      settings = getSettingsFromForm();
      renderMainResult();
      renderStats();
      renderTable();
      renderInsights();
    });
  });

  elements.saveSettingsBtn.addEventListener("click", () => {
    settings = getSettingsFromForm();
    saveSettings();
    showFeedback("Parâmetros salvos neste navegador.");
  });

  elements.resetBtn.addEventListener("click", restoreDefaults);
  elements.exportBtn.addEventListener("click", exportCsv);
  elements.printBtn.addEventListener("click", () => window.print());
  elements.copyTextBtn.addEventListener("click", copySummary);
  elements.searchInput.addEventListener("input", renderTable);
  elements.sortSelect.addEventListener("change", renderTable);
  elements.addRouteBtn.addEventListener("click", addOrUpdateRoute);
  elements.closeModalBtn.addEventListener("click", closeEditModal);
  elements.saveRouteBtn.addEventListener("click", saveCurrentEdit);
  elements.deleteRouteBtn.addEventListener("click", deleteCurrentRoute);

  elements.editModal.addEventListener("click", (event) => {
    if (event.target === elements.editModal) closeEditModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && elements.editModal.classList.contains("open")) closeEditModal();
  });
}

applySettingsToForm();
bindEvents();
renderAll();
