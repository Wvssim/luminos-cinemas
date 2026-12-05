import type { View } from '../booking';

const STEP_ORDER: View[] = ['film', 'seats', 'snacks', 'pay', 'success'];
const STEP_LABEL: Record<string, string> = {
  film: 'Séance',
  seats: 'Sièges',
  snacks: 'Snacks',
  pay: 'Paiement',
  success: 'Billet',
};

export default function Header({ view, onHome }: { view: View; onHome: () => void }) {
  const currentIdx = STEP_ORDER.indexOf(view);

  return (
    <>
      <div className="demoBadge">
        <span>🎬 DÉMO STATIQUE AUTONOME</span>
        <span>—</span>
        <span>
          Données et paiement <b>simulés</b> dans le navigateur. L'application réelle utilise Next.js + Supabase + Stripe
          (voir README du dépôt).
        </span>
      </div>
      <header className="hd">
        <div className="hd__logo" onClick={onHome} role="button" tabIndex={0}>
          Lumière <b>Cinémas</b>
        </div>
        {currentIdx >= 0 && (
          <nav className="hd__steps">
            {STEP_ORDER.map((s, i) => (
              <span key={s} className={i === currentIdx ? 'is-on' : i < currentIdx ? 'is-done' : ''}>
                {i + 1}. {STEP_LABEL[s]}
              </span>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
