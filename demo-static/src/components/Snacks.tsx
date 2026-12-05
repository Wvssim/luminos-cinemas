import { useState } from 'react';
import { SNACKS } from '../data/snacks';

export default function Snacks({
  initialCart,
  onConfirm,
  onBack,
}: {
  initialCart: Record<string, number>;
  onConfirm: (cart: Record<string, number>) => void;
  onBack: () => void;
}) {
  const [cart, setCart] = useState<Record<string, number>>(initialCart);

  function setQty(id: string, qty: number) {
    setCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }

  const total = Object.entries(cart).reduce((a, [id, qty]) => {
    const snack = SNACKS.find((s) => s.id === id);
    return a + (snack ? snack.price * qty : 0);
  }, 0);

  return (
    <div className="snk">
      <div className="snk__inner">
        <div className="snk__head">
          <h1 className="snk__h1">
            Vos <em>snacks</em>
          </h1>
          <span className="snk__sub">Optionnel — à récupérer au comptoir avant la séance</span>
        </div>

        <div className="snk__grid">
          {SNACKS.map((snack) => {
            const qty = cart[snack.id] ?? 0;
            return (
              <div key={snack.id} className={`snack ${qty > 0 ? 'is-on' : ''}`}>
                <div className="snack__top">
                  <span className="snack__emoji">{snack.emoji}</span>
                  <span className="snack__price">{snack.price.toFixed(2)} MAD</span>
                </div>
                <h3 className="snack__name">{snack.name}</h3>
                <span className="snack__size">{snack.size}</span>
                <p className="snack__desc">{snack.description}</p>
                <div className="snack__qty">
                  <button className="qtyBtn" disabled={qty === 0} onClick={() => setQty(snack.id, qty - 1)}>
                    −
                  </button>
                  <span className="qtyVal">{qty}</span>
                  <button className="qtyBtn" onClick={() => setQty(snack.id, qty + 1)}>
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 24 }}>
          <button className="btn btn--ghost" onClick={onBack}>
            ← Changer les sièges
          </button>
        </div>
      </div>

      <div className="selPanel">
        <div className="selPanel__list">
          {Object.keys(cart).length === 0 && (
            <span className="selPanel__placeholder">Aucun snack sélectionné — c'est aussi un choix</span>
          )}
          {Object.entries(cart).map(([id, qty]) => {
            const snack = SNACKS.find((s) => s.id === id);
            if (!snack) return null;
            return (
              <span key={id} className="selChip">
                <b>{qty}×</b> {snack.emoji} {snack.name}
              </span>
            );
          })}
        </div>
        <div className="selPanel__sum">
          <div className="selPanel__total">
            <span className="selPanel__totalK">Total snacks</span>
            <span className="selPanel__totalV">{total.toFixed(2)} MAD</span>
          </div>
          <button className="btn btn--primary" onClick={() => onConfirm(cart)}>
            Continuer → Paiement
          </button>
        </div>
      </div>
    </div>
  );
}
