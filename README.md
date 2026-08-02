# TravelWise — Travel Recommendation Website

Final project for **JavaScript Programming Essentials** (IBM / Coursera).
A multi-page travel recommendation website that helps users discover ideal
destinations — beaches, temples, and countries — based on a search keyword.

## Features (maps to the 9 grading criteria)

| # | Criterion | Where |
|---|-----------|-------|
| 1 | Public GitHub repo URL | (your repo link) |
| 2 | Home, About Us, Contact Us pages | `index.html`, `about.html`, `contact.html` |
| 3 | Navigation bar | present on all three pages |
| 4 | Home page introduction | hero section on `index.html` |
| 5 | About Us page elements | mission text + team members |
| 6 | Contact Us email form | form on `contact.html` |
| 7 | Beach recommendation (2 images) | search **beach** |
| 8 | Temple recommendation (2 images) | search **temple** |
| 9 | Country recommendation (2 images) | search **Australia**, **Japan**, or **Brazil** |

## How to use

Open `index.html` and use the search box in the navigation bar:
- Type `beach` (or `beaches`) → two beach recommendations
- Type `temple` (or `temples`) → two temple recommendations
- Type a country: `Australia`, `Japan`, or `Brazil` → two cities in that country
- **Clear** button removes the results

## Tech

- HTML5, CSS3
- Vanilla JavaScript using the `fetch()` API to load `travel_recommendation_api.json`

## Run locally

Because the app uses `fetch()`, open it through a local server (not `file://`):

```bash
# Python 3
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a **public** GitHub repository and push these files.
2. Go to **Settings → Pages**, set the source to the `main` branch (root), and save.
3. GitHub gives you a URL like `https://<username>.github.io/<repo>/`.
4. Submit **both** links (repository URL and the GitHub Pages URL) in Coursera,
   each starting with `https://`.
