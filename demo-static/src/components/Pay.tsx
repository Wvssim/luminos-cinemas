import { useState } from 'react';
import { FILMS } from '../data/films';
import { getScreening } from '../data/screenings';
import { SNACKS } from '../data/snacks';
import { posterStyle } from '../data/poster';
import { formatDateLabel, formatTime } from '../data/seatmap';
import type { BookingState } from '../booking';

export default function Pay({
  booking,
  onPay,
  onBack,
}: {
  booking: BookingState;
  onPay: (fullName: string, email: string) => void;
  onBack: () => void;
}) {
  const screening = getScreening(booking.screeningId!);
  const film = FILMS.find((f) => f.id === booking.filmId);
  const [fullName, setFullName] = useState(booking.fullName);
  const [email, setEmail] = useState(booking.email);
  const [method, setMethod] = useState<'card' | 'cash'>('card');
  const [paying, setPaying] = useState(false);

  if (!screening || !film) return null;

  const seatsTotal = booking.seats.reduce((a, s) => a + s.price, 0);
  const snacksTotal = Object.entries(booking.snacks).reduce((a, [id, qty]) => {
    const snack = SNACKS.find((s) => s.id === id);
    return a + (snack ? snack.price * qty : 0);
  }, 0);
  const total = seatsTotal + snacksTotal;
  const canPay = fullName.trim().length > 1 && /\S+@\S+\.\S+/.test(email) && !paying;

  function handlePay() {
    if (!canPay) return;
    setPaying(true);
    // Simule une latence de paiement réseau — aucun appel réel n'est effectué.
    window.setTimeout(() => onPay(fullName, email), 1400);
  }

  return (
    <div className="pay">
      <div className="pay__inner">
        <div>
          <h1 className="pay__h1">
            <em>Paiement</em> (démo)
          </h1>

          <div className="pay__sect">
            <div className="pay__sectH">
              <b>01</b> Vos coordonnées
            </div>
            <div className="pay__field">
              <label>Nom complet</label>
              <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Ex. Sara Benali" />
            </div>
            <div className="pay__field">
              <label>Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vous@exemple.com" type="email" />
            </div>
          </div>

          <div className="pay__sect">
            <div className="pay__sectH">
              <b>02</b> Mode de paiement
            </div>
            <div className="pay__methods">
              <button className={`payMethod ${method === 'card' ? 'is-on' : ''}`} onClick={() => setMethod('card')}>
                <span className="payMethod__icon">💳</span>
                Carte bancaire
              </button>
              <button className={`payMethod ${method === 'cash' ? 'is-on' : ''}`} onClick={() => setMethod('cash')}>
                <span className="payMethod__icon">🏦</span>
                Espèces au guichet
              </button>
            </div>
            <p style={{ fontSize: 12, color: 'var(--ink-3)', lineHeight: 1.5 }}>
              Démo statique : aucune véritable transaction n'est effectuée. Le bouton « Payer (démo) » simule un court
              délai réseau puis génère un billet avec QR code factice. L'application réelle utilise Stripe Checkout.
            </p>
          </div>

          <button className="btn btn--ghost" onClick={onBack} disabled={paying}>
            ← Revenir aux snacks
          </button>
        </div>

        <aside>
          <div className="recap">
            <div className="recap__h">Récapitulatif</div>
            <div className="recap__film">
              <div className="recap__poster" style={posterStyle(film)}>
                {film.poster_text}
              </div>
              <div className="recap__filmInfo">
                <h4>{film.title}</h4>
                <span>{formatDateLabel(screening.starts_at)}</span>
                <span>
                  {formatTime(screening.starts_at)} · {screening.room}
                </span>
                <span>{screening.format}</span>
              </div>
            </div>

            <div className="recap__line">
              <span>
                {booking.seats.length} place{booking.seats.length > 1 ? 's' : ''} ({booking.seats.map((s) => s.id).join(', ')})
              </span>
              <span>{seatsTotal.toFixed(2)} MAD</span>
            </div>
            {snacksTotal > 0 && (
              <div className="recap__line">
                <span>Snacks</span>
                <span>{snacksTotal.toFixed(2)} MAD</span>
              </div>
            )}
            <div className="recap__line">
              <span>Frais de réservation</span>
              <span>0,00 MAD</span>
            </div>
            <div className="recap__line is-total">
              <span>Total</span>
              <b>{total.toFixed(2)} MAD</b>
            </div>

            <button className="btn btn--primary recap__btn" disabled={!canPay} onClick={handlePay}>
              {paying ? (
                <span className="loaderDots">
                  <span /> <span /> <span />
                </span>
              ) : (
                'Payer (démo)'
              )}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
