import { FILMS } from '../data/films';
import { backdropStyle, posterStyle } from '../data/poster';
import type { Film } from '../data/types';

export default function Home({ onSelectFilm }: { onSelectFilm: (filmId: string) => void }) {
  const hero = FILMS[0];

  return (
    <div className="home">
      <section className="home__hero">
        <div className="home__heroBg" style={backdropStyle(hero)} />
        <div className="home__heroInner">
          <div className="home__heroBadge">
            <span>À l'affiche cette semaine</span>
            <span className="dot" />
            <span>8 films · 2 salles</span>
          </div>
          <h1 className="home__heroTitle">{hero.title}</h1>
          <p className="home__heroTagline">{hero.tagline}</p>
          <div className="home__heroMeta">
            <span>{hero.genres.join(' · ')}</span>
            <span className="sep">/</span>
            <span>{hero.duration} min</span>
            <span className="sep">/</span>
            <span>{hero.rating}</span>
          </div>
          <div className="home__heroBtns">
            <button className="btn btn--primary" onClick={() => onSelectFilm(hero.id)}>
              Réserver une séance
            </button>
            <a className="btn btn--ghost" href="#programme">
              Voir le programme
            </a>
          </div>
        </div>
      </section>

      <section className="films" id="programme">
        <div className="films__head">
          <div>
            <h2 className="films__title">
              Le <em>programme</em>
            </h2>
          </div>
          <span className="films__sub">{FILMS.length} films à l'affiche</span>
        </div>
        <div className="filmsGrid">
          {FILMS.map((film) => (
            <FilmCard key={film.id} film={film} onClick={() => onSelectFilm(film.id)} />
          ))}
        </div>
      </section>
    </div>
  );
}

function FilmCard({ film, onClick }: { film: Film; onClick: () => void }) {
  return (
    <button className="filmCard" onClick={onClick}>
      <div className="filmCard__poster" style={posterStyle(film)}>
        {film.poster_text}
      </div>
      <h3 className="filmCard__title">{film.title}</h3>
      <div className="filmCard__meta">
        <span>{film.genres[0]}</span>
        <span className="sep">·</span>
        <span>{film.duration} min</span>
        <span className="sep">·</span>
        <span>{film.rating}</span>
      </div>
    </button>
  );
}
