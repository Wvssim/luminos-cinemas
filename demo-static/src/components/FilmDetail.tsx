import { useMemo, useState } from 'react';
import { FILMS } from '../data/films';
import { screeningsForFilm } from '../data/screenings';
import { backdropStyle, posterStyle } from '../data/poster';
import { dateKey, formatDateLabel, formatTime } from '../data/seatmap';

export default function FilmDetail({
  filmId,
  onSelectScreening,
  onBack,
}: {
  filmId: string;
  onSelectScreening: (screeningId: string) => void;
  onBack: () => void;
}) {
  const film = FILMS.find((f) => f.id === filmId);
  const screenings = useMemo(() => screeningsForFilm(filmId), [filmId]);

  const days = useMemo(() => {
    const seen = new Map<string, string>();
    for (const s of screenings) {
      const k = dateKey(s.starts_at);
      if (!seen.has(k)) seen.set(k, s.starts_at);
    }
    return Array.from(seen.entries());
  }, [screenings]);

  const [activeDay, setActiveDay] = useState<string | null>(days[0]?.[0] ?? null);

  if (!film) return null;

  const shownScreenings = screenings.filter((s) => dateKey(s.starts_at) === activeDay);

  return (
    <div className="scr">
      <section className="scr__hero">
        <div className="scr__heroBg" style={backdropStyle(film)} />
        <div className="scr__heroInner">
          <div className="scr__poster" style={posterStyle(film)}>
            {film.poster_text}
          </div>
          <div>
            <button className="btn btn--ghost" style={{ marginBottom: 20 }} onClick={onBack}>
              ← Retour au programme
            </button>
            <h1 className="scr__title">{film.title}</h1>
            <p className="scr__tagline">{film.tagline}</p>
            <div className="scr__meta">
              <span>{film.director}</span>
              <span className="sep">/</span>
              <span>{film.year}</span>
              <span className="sep">/</span>
              <span>{film.duration} min</span>
              <span className="sep">/</span>
              <span>{film.genres.join(', ')}</span>
              <span className="sep">/</span>
              <span>{film.rating}</span>
            </div>
            <p className="scr__synopsis">{film.synopsis}</p>
            <div className="scr__cast">
              <b>Casting</b>
              {film.cast_members.join(' · ')}
            </div>
          </div>
        </div>
      </section>

      <section className="scr__sect">
        <div className="scr__sectTitle">Choisir une date</div>
        <div className="scr__dates">
          {days.map(([key, iso]) => (
            <button
              key={key}
              className={`scr__date ${key === activeDay ? 'is-on' : ''}`}
              onClick={() => setActiveDay(key)}
            >
              {formatDateLabel(iso)}
            </button>
          ))}
        </div>
      </section>

      <section className="scr__sect">
        <div className="scr__sectTitle">Séances disponibles</div>
        <div className="scr__shows">
          {shownScreenings.map((s) => (
            <button key={s.id} className="show" onClick={() => onSelectScreening(s.id)}>
              <span className="show__time">{formatTime(s.starts_at)}</span>
              <span className="show__info">
                <span className="show__room">{s.room}</span>
                <span className="show__format">{s.format}</span>
              </span>
              <span className="show__from">
                dès
                <b>{s.price_standard.toFixed(2)} MAD</b>
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
