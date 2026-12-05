import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { FILMS } from '../data/films';
import { getScreening } from '../data/screenings';
import { SNACKS } from '../data/snacks';
import { formatDateLabel, formatTime } from '../data/seatmap';
import type { BookingState } from '../booking';

export default function Ticket({
  booking,
  reference,
  onRestart,
}: {
  booking: BookingState;
  reference: string;
  onRestart: () => void;
}) {
  const screening = getScreening(booking.screeningId!);
  const film = FILMS.find((f) => f.id === booking.filmId);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

  const seatsTotal = booking.seats.reduce((a, s) => a + s.price, 0);
  const snacksTotal = Object.entries(booking.snacks).reduce((a, [id, qty]) => {
    const snack = SNACKS.find((s) => s.id === id);
    return a + (snack ? snack.price * qty : 0);
  }, 0);
  const total = seatsTotal + snacksTotal;

  useEffect(() => {
    if (!screening || !film) return;
    // Le QR code encode des données fictives (référence + séance), générées et
    // rendues entièrement côté client — aucune API externe n'est appelée.
    const payload = JSON.stringify({
      ref: reference,
      film: film.title,
      screening: screening.id,
      seats: booking.seats.map((s) => s.id),
      demo: true,
    });
    QRCode.toDataURL(payload, {
      width: 240,
      margin: 1,
      color: { dark: '#08080a', light: '#f4efe6' },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(null));
  }, [screening, film, reference, booking.seats]);

  if (!screening || !film) return null;

  return (
    <div className="cfm">
      <div className="cfm__check">✓</div>
      <h1 className="cfm__h">
        Réservation <em>confirmée</em>
      </h1>
      <p className="cfm__sub">Billet simulé — rien n'a été débité, aucune donnée n'a quitté votre navigateur.</p>

      <div className="ticket">
        <div className="ticket__main">
          <div className="ticket__brand">Lumière Cinémas — Démo</div>
          <h2 className="ticket__title">{film.title}</h2>
          <div className="ticket__sub">
            {formatDateLabel(screening.starts_at)} · {formatTime(screening.starts_at)} · {screening.room}
          </div>

          <div className="ticket__grid">
            <div className="ticket__cell">
              <span className="ticket__cellK">Sièges</span>
              <span className="ticket__cellV">{booking.seats.map((s) => s.id).join(', ')}</span>
            </div>
            <div className="ticket__cell">
              <span className="ticket__cellK">Titulaire</span>
              <span className="ticket__cellV">{booking.fullName}</span>
            </div>
            <div className="ticket__cell">
              <span className="ticket__cellK">Total</span>
              <span className="ticket__cellV">{total.toFixed(2)} MAD</span>
            </div>
          </div>
        </div>
        <div className="ticket__qr">
          {qrDataUrl ? (
            <img src={qrDataUrl} alt={`QR code factice de la réservation ${reference}`} />
          ) : (
            <div style={{ width: 120, height: 120, background: 'var(--bg-4)', borderRadius: 4 }} />
          )}
        </div>
      </div>

      <div className="cfm__ref">
        Référence : <b>{reference}</b>
      </div>

      <div className="cfm__cta">
        <button className="btn btn--primary" onClick={onRestart}>
          Faire une nouvelle réservation (démo)
        </button>
      </div>
    </div>
  );
}
