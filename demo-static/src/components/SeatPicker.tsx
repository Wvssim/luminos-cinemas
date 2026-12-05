import { useMemo, useState } from 'react';
import { FILMS } from '../data/films';
import { getScreening } from '../data/screenings';
import { buildSeatMap, formatDateLabel, formatTime } from '../data/seatmap';
import type { SelectedSeat } from '../booking';

export default function SeatPicker({
  screeningId,
  initialSeats,
  onConfirm,
  onBack,
}: {
  screeningId: string;
  initialSeats: SelectedSeat[];
  onConfirm: (seats: SelectedSeat[]) => void;
  onBack: () => void;
}) {
  const screening = getScreening(screeningId);
  const film = FILMS.find((f) => f.id === screening?.film_id);
  const rows = useMemo(
    () => (screening ? buildSeatMap(screening.total_seats, 0.22, screening.id.length * 7 + 11) : []),
    [screening]
  );

  const [selected, setSelected] = useState<Map<string, SelectedSeat>>(
    () => new Map(initialSeats.map((s) => [s.id, s]))
  );

  if (!screening || !film) return null;

  function priceFor(category: 'standard' | 'premium') {
    return category === 'premium' ? screening!.price_premium : screening!.price_standard;
  }

  function toggleSeat(id: string, category: 'standard' | 'premium', occupied: boolean) {
    if (occupied) return;
    setSelected((prev) => {
      const next = new Map(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.set(id, { id, category, price: priceFor(category) });
      }
      return next;
    });
  }

  const total = Array.from(selected.values()).reduce((a, s) => a + s.price, 0);

  return (
    <div className="seats">
      <div className="seats__inner">
        <div className="seats__head">
          <div>
            <h1 className="seats__h1">
              <em>{film.title}</em>
            </h1>
            <div className="seats__sub">
              {formatDateLabel(screening.starts_at)} · {formatTime(screening.starts_at)} · {screening.room}
            </div>
          </div>
          <div className="seats__legend">
            <span className="legendItem">
              <span className="legendDot" style={{ background: '#3b3b40' }} /> Standard · {screening.price_standard.toFixed(2)} MAD
            </span>
            <span className="legendItem">
              <span className="legendDot" style={{ background: '#5a4a2c' }} /> Premium · {screening.price_premium.toFixed(2)} MAD
            </span>
            <span className="legendItem">
              <span className="legendDot" style={{ background: 'rgba(255,0,0,0.4)' }} /> Occupé
            </span>
            <span className="legendItem">
              <span className="legendDot" style={{ background: '#22c55e' }} /> Sélectionné
            </span>
          </div>
        </div>

        <div className="room">
          <div className="room__stage">
            <div className="room__screen" />
            <div className="room__rows">
              {rows.map(({ row, seats }) => (
                <div className="room__row" key={row}>
                  <span className="room__rowLabel">{row}</span>
                  {seats.map((seat) => (
                    <button
                      key={seat.id}
                      className={[
                        'seat',
                        `seat--${seat.category}`,
                        seat.occupied ? 'is-occupied' : '',
                        selected.has(seat.id) ? 'is-selected' : '',
                        seat.aisleAfter ? 'is-aisle' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      title={`${seat.id} · ${seat.category === 'premium' ? 'Premium' : 'Standard'}`}
                      onClick={() => toggleSeat(seat.id, seat.category, seat.occupied)}
                    />
                  ))}
                  <span className="room__rowLabel">{row}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <button className="btn btn--ghost" onClick={onBack}>
            ← Changer de séance
          </button>
        </div>
      </div>

      <div className="selPanel">
        <div className="selPanel__list">
          {selected.size === 0 && <span className="selPanel__placeholder">Sélectionnez vos sièges sur le plan</span>}
          {Array.from(selected.values()).map((s) => (
            <span key={s.id} className={`selChip ${s.category === 'premium' ? 'selChip--premium' : ''}`}>
              <b>{s.id}</b>
              <button className="selChip__x" onClick={() => toggleSeat(s.id, s.category, false)}>
                ×
              </button>
            </span>
          ))}
        </div>
        <div className="selPanel__sum">
          <div className="selPanel__total">
            <span className="selPanel__totalK">Total sièges</span>
            <span className="selPanel__totalV">{total.toFixed(2)} MAD</span>
          </div>
          <button
            className="btn btn--primary"
            disabled={selected.size === 0}
            onClick={() => onConfirm(Array.from(selected.values()))}
          >
            Continuer → Snacks
          </button>
        </div>
      </div>
    </div>
  );
}
