const movies = [
  {
    id: 1,
    title: "Solar Drift",
    year: 2023,
    genres: ["Sci-Fi", "Adventure"],
    poster: "images/poster-1.svg",
    description:
      "A pilot stranded near a dying star races a rogue AI to reach a hidden colony.",
    director: "Lena Hart",
    cast: "Rami A., Kira M., Devon S."
  },
  {
    id: 2,
    title: "The Glass Harbor",
    year: 2022,
    genres: ["Mystery", "Drama"],
    poster: "images/poster-2.svg",
    description:
      "A detective returns to her coastal hometown to reopen an unsolved disappearance.",
    director: "Jon Park",
    cast: "Mira T., Felix J., Naomi Q."
  },
  {
    id: 3,
    title: "Iron Pulse",
    year: 2024,
    genres: ["Action", "Thriller"],
    poster: "images/poster-3.svg",
    description:
      "An underground racer is pulled into a cyber-heist that rewires the city grid.",
    director: "Alix Rowe",
    cast: "Theo N., Zara K., Luis P."
  },
  {
    id: 4,
    title: "Paper Moons",
    year: 2021,
    genres: ["Romance", "Drama"],
    poster: "images/poster-4.svg",
    description:
      "Two illustrators chase a comet trail and rekindle a bond across continents.",
    director: "Mina Cho",
    cast: "Aya L., Marcus R., Benji W."
  },
  {
    id: 5,
    title: "Echoes of Verdant",
    year: 2020,
    genres: ["Fantasy", "Adventure"],
    poster: "images/poster-5.svg",
    description:
      "A botanist and a rebel mage protect a forest that whispers the future.",
    director: "Priya S.",
    cast: "Nia C., Omar V., Elise H."
  },
  {
    id: 6,
    title: "Downshift",
    year: 2023,
    genres: ["Comedy", "Road"],
    poster: "images/poster-6.svg",
    description:
      "A food truck crew takes a chaotic road trip to save their hometown diner.",
    director: "Cole I.",
    cast: "Jules P., Simon G., Talia B."
  },
  {
    id: 7,
    title: "Signal 9",
    year: 2024,
    genres: ["Sci-Fi", "Thriller"],
    poster: "images/poster-7.svg",
    description:
      "A linguist decodes a repeating beacon that might not be from Earth.",
    director: "Rafael D.",
    cast: "Nora E., Callum Z., Ivy J."
  },
  {
    id: 8,
    title: "Stillwater Pact",
    year: 2019,
    genres: ["Action", "Mystery"],
    poster: "images/poster-8.svg",
    description:
      "A journalist and a mercenary uncover a hidden treaty that fuels a war.",
    director: "Sienna K.",
    cast: "Eli H., Rhea M., Anton Q."
  }
];

const movieGrid = document.getElementById("movie-grid");
const genreList = document.getElementById("genre-list");
const searchInput = document.getElementById("search-input");
const resultsCount = document.getElementById("results-count");
const emptyState = document.getElementById("empty-state");

const modal = document.getElementById("movie-modal");
const modalPoster = document.getElementById("modal-poster");
const modalName = document.getElementById("modal-name");
const modalYear = document.getElementById("modal-year");
const modalGenres = document.getElementById("modal-genres");
const modalDescription = document.getElementById("modal-description");
const modalDirector = document.getElementById("modal-director");
const modalCast = document.getElementById("modal-cast");
const modalClose = document.getElementById("modal-close");

const selectedGenres = new Set();
let searchTerm = "";

const themeToggle = document.getElementById("theme-toggle");
const storedTheme = localStorage.getItem("theme");
if (storedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.checked = true;
}

themeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode", themeToggle.checked);
  localStorage.setItem("theme", themeToggle.checked ? "dark" : "light");
});

function getGenres() {
  const genreSet = new Set();
  movies.forEach((movie) => movie.genres.forEach((genre) => genreSet.add(genre)));
  return Array.from(genreSet).sort();
}

function renderGenres() {
  const genres = getGenres();
  genreList.innerHTML = "";
  genres.forEach((genre) => {
    const label = document.createElement("label");
    label.className = "genre-item";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = genre;

    const span = document.createElement("span");
    span.textContent = genre;

    label.appendChild(input);
    label.appendChild(span);
    genreList.appendChild(label);
  });
}

function renderMovies(list) {
  movieGrid.innerHTML = "";

  if (!list.length) {
    emptyState.hidden = false;
    resultsCount.textContent = "0 titles";
    return;
  }

  emptyState.hidden = true;
  resultsCount.textContent = `${list.length} titles`;

  list.forEach((movie, index) => {
    const card = document.createElement("article");
    card.className = "movie-card";
    card.style.setProperty("--i", index);
    card.innerHTML = `
      <img class="movie-poster" src="${movie.poster}" alt="${movie.title}" />
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <span>${movie.year}</span>
      </div>
    `;

    card.addEventListener("click", () => openModal(movie));
    movieGrid.appendChild(card);
  });
}

function matchesGenres(movie) {
  if (selectedGenres.size === 0) return true;
  return movie.genres.some((genre) => selectedGenres.has(genre));
}

function matchesSearch(movie) {
  if (!searchTerm) return true;
  return movie.title.toLowerCase().includes(searchTerm);
}

function applyFilters() {
  const filtered = movies.filter(
    (movie) => matchesGenres(movie) && matchesSearch(movie)
  );
  renderMovies(filtered);
}

function debounce(callback, delay) {
  let timeoutId;
  return (...args) => {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  };
}

genreList.addEventListener("change", (event) => {
  const target = event.target;
  if (target && target.matches("input[type='checkbox']")) {
    if (target.checked) {
      selectedGenres.add(target.value);
    } else {
      selectedGenres.delete(target.value);
    }
    applyFilters();
  }
});

searchInput.addEventListener(
  "input",
  debounce((event) => {
    searchTerm = event.target.value.trim().toLowerCase();
    applyFilters();
  }, 400)
);

function openModal(movie) {
  modalPoster.src = movie.poster;
  modalPoster.alt = movie.title;
  modalName.textContent = movie.title;
  modalYear.textContent = movie.year;
  modalGenres.textContent = movie.genres.join(" • ");
  modalDescription.textContent = movie.description;
  modalDirector.textContent = movie.director;
  modalCast.textContent = movie.cast;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

renderGenres();
renderMovies(movies);
