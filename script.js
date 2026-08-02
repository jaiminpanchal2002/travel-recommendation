// ===== Travel Recommendation Search Logic =====
// Fetches destination data from the local JSON API and renders results
// based on the user's search keyword: "beach", "temple", or a country name.

const API_URL = 'travel_recommendation_api.json';

// Run only on pages that have the search UI (the Home page).
document.addEventListener('DOMContentLoaded', () => {
  const searchBtn = document.getElementById('search-btn');
  const clearBtn = document.getElementById('clear-btn');
  const searchInput = document.getElementById('search-input');

  if (searchBtn) {
    searchBtn.addEventListener('click', searchDestinations);
  }
  if (clearBtn) {
    clearBtn.addEventListener('click', clearResults);
  }
  if (searchInput) {
    // Allow pressing Enter to search.
    searchInput.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') searchDestinations();
    });
  }
});

async function searchDestinations() {
  const input = document.getElementById('search-input');
  const resultsDiv = document.getElementById('results');
  const keyword = input.value.trim().toLowerCase();

  if (!keyword) {
    resultsDiv.innerHTML =
      '<p class="no-results">Please type a keyword such as "beach", "temple", or a country name.</p>';
    return;
  }

  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    let matches = [];

    // Match beaches (accepts "beach" or "beaches")
    if (keyword === 'beach' || keyword === 'beaches') {
      matches = data.beaches;
    }
    // Match temples (accepts "temple" or "temples")
    else if (keyword === 'temple' || keyword === 'temples') {
      matches = data.temples;
    }
    // Otherwise try to match a country by name
    else {
      const country = data.countries.find(
        (c) => c.name.toLowerCase() === keyword
      );
      if (country) {
        matches = country.cities;
      }
    }

    renderResults(matches, keyword);
  } catch (error) {
    resultsDiv.innerHTML =
      '<p class="no-results">Something went wrong loading recommendations. Please try again.</p>';
    console.error('Error fetching data:', error);
  }
}

function renderResults(items, keyword) {
  const resultsDiv = document.getElementById('results');

  if (!items || items.length === 0) {
    resultsDiv.innerHTML = `<p class="no-results">No recommendations found for "${keyword}". Try "beach", "temple", "Australia", "Japan", or "Brazil".</p>`;
    return;
  }

  resultsDiv.innerHTML = items
    .map(
      (item) => `
      <div class="card">
        <img src="${item.imageUrl}" alt="${item.name}" />
        <div class="card-body">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </div>
      </div>`
    )
    .join('');
}

function clearResults() {
  document.getElementById('search-input').value = '';
  document.getElementById('results').innerHTML = '';
}
