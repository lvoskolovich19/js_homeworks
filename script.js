const API_KEY = '844a37e8';
const BASE_URL = 'https://omdbapi.com';

const searchInput = document.getElementById('searchInput');
const moviesGrid = document.getElementById('moviesGrid');
const statusMessage = document.getElementById('statusMessage');


let debounceTimer;

searchInput.addEventListener('input', (event) => {
  const query = event.target.value.trim();

  clearTimeout(debounceTimer);

  if (!query) {
    moviesGrid.innerHTML = '';
    statusMessage.textContent = '';
    return;
  }

  debounceTimer = setTimeout(() => {
    fetchMovies(query);
  }, 500);
});

async function fetchMovies(searchQuery) {
  statusMessage.textContent = 'Пошук фільмів...';
  moviesGrid.innerHTML = '';

  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(searchQuery)}`);

    if (!response.ok) {
      throw new Error(`Помилка мережі: ${response.status}`);
    }

    const data = await response.json();

    if (data.Response === 'True') {
      statusMessage.textContent = '';
      renderMovies(data.Search);
    } else {
      statusMessage.textContent = `Нічого не знайдено (${data.Error})`;
    }

  } catch (error) {
    console.error('Помилка під час запиту:', error);
    statusMessage.textContent = 'Сталася помилка під час завантаження даних. Перевірте з’єднання з інтернетом.';
  }
}

function renderMovies(movies) {
  const placeholderPoster = 'https://placeholder.com';

  moviesGrid.innerHTML = movies.map(movie => {
    const poster = movie.Poster !== 'N/A' ? movie.Poster : placeholderPoster;

    return `
     <article class="movie-card">
     <img src="${poster}" alt="${movie.Title}" class="movie-poster" loading="lazy">
     <div class="movie-info">
     <h2 class="movie-title">${movie.Title}</h2>
     <div class="movie-meta">
     <span> ${movie.Year}</span>
     <span class="movie-type">${movie.Type}</span>
     </div>
    </div>
   </article>
    `;
  }).join('');
}