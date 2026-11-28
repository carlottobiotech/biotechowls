import { GAMES } from "./gamesData.js";
import { initCanvasBackground } from "./canvasBg.js";

const gridEl = document.getElementById("games-grid");
const filterEl = document.getElementById("filter-buttons");
const searchEl = document.getElementById("search-input");

let activeCategory = "Todos";
let searchTerm = "";

function getCategories() {
  const unique = new Set(GAMES.map((g) => g.category));
  return ["Todos", ...unique];
}

function renderFilters() {
  filterEl.innerHTML = "";

  getCategories().forEach((category) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn ${category === activeCategory ? "active" : ""}`;
    btn.textContent = category;

    btn.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderGames();
    });

    filterEl.appendChild(btn);
  });
}

function createGameCard(game) {
  const article = document.createElement("article");
  article.className = "game-card";
  article.style.setProperty("--card-accent", game.accent);

  const banner = document.createElement("div");
  banner.className = "card-banner";

  if (game.image) {
    const img = document.createElement("img");
    img.src = game.image;
    img.alt = `Capa do jogo ${game.title}`;
    img.loading = "lazy";
    img.onerror = () => {
      img.remove();
      const iconSpan = document.createElement("span");
      iconSpan.className = "card-icon";
      iconSpan.textContent = game.icon;
      banner.appendChild(iconSpan);
    };
    banner.appendChild(img);
  } else {
    const iconSpan = document.createElement("span");
    iconSpan.className = "card-icon";
    iconSpan.textContent = game.icon;
    banner.appendChild(iconSpan);
  }

  const categoryTag = document.createElement("span");
  categoryTag.className = "card-category";
  categoryTag.textContent = game.category;
  banner.appendChild(categoryTag);

  const body = document.createElement("div");
  body.className = "card-body";

  body.innerHTML = `
    <h2 class="card-title">${game.title}</h2>
    <p class="card-desc">${game.description}</p>
    <div class="card-actions">
      <a class="btn btn-play" href="${game.playUrl}" target="_blank" rel="noopener noreferrer">
        ▶ Jogar
      </a>
      ${
        game.repoUrl
          ? `<a class="btn btn-repo" href="${game.repoUrl}" target="_blank" rel="noopener noreferrer">
              Código
            </a>`
          : ""
      }
    </div>
  `;

  article.append(banner, body);
  return article;
}

function renderGames() {
  const query = searchTerm.trim().toLowerCase();

  const filtered = GAMES.filter((game) => {
    const matchesCategory =
      activeCategory === "Todos" || game.category === activeCategory;
    const matchesSearch =
      !query ||
      game.title.toLowerCase().includes(query) ||
      game.description.toLowerCase().includes(query) ||
      game.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  gridEl.innerHTML = "";

  if (filtered.length === 0) {
    gridEl.innerHTML = `<p class="empty-state">Nenhum jogo encontrado para "${searchTerm}".</p>`;
    return;
  }

  filtered.forEach((game) => {
    gridEl.appendChild(createGameCard(game));
  });
}

searchEl.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderGames();
});

initCanvasBackground("bg-canvas");
renderFilters();
renderGames();
