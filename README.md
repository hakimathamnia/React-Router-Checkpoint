# React Router Checkpoint — Movie App

GOMYCODE checkpoint — Front End Development : React Router.
This is the movie app from the React Hooks checkpoint, with several pages thanks to React Router.

**Author:** Hakim Athamnia — [github.com/hakimathamnia](https://github.com/hakimathamnia)

## What was asked

1. **Description and trailer in the movie object:** each movie in `src/data/movies.js` has a `description` and a `trailerURL` (YouTube embed link)
2. **Click on a card:** every `MovieCard` is a `Link` to `/movie/:id`, the page with the description and the trailer
3. **Go back:** the details page has a "Back to home" link

The filter (title and rating) and the "Add a movie" form still work. The form now has an optional field for the YouTube trailer link.

## Routes

| Path | Page | Content |
|---|---|---|
| `/` | `Home` | Filter, add form and list of movies |
| `/movie/:id` | `MovieDetails` | Poster, rating, description and trailer of one movie |
| `*` | `NotFound` | Message and link to the home page |

## How it works

- `BrowserRouter` wraps the app in `index.js`
- `Routes` and `Route` are defined in `App.js`
- `useParams` gives the `id` from the URL, and `find()` gets the right movie
- `Link` changes the page without reloading. The state is in `App`, so the filters and the added movies are kept when we come back to the home page

Added movies are only stored in the state, so they disappear if the page is refreshed.

## Project structure

```
src/
├── components/
│   ├── AddMovie.js
│   ├── Filter.js
│   ├── MovieCard.js
│   ├── MovieList.js
│   ├── Poster.js
│   └── StarRating.js
├── data/movies.js
├── pages/
│   ├── Home.js
│   ├── MovieDetails.js
│   └── NotFound.js
├── utils/getEmbedURL.js   # YouTube link -> embed link
├── App.js
├── App.css
└── index.js
```

## Run the project

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).
