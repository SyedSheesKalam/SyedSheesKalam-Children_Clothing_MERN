import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Art from '../components/Art.jsx';
import { api, rs } from '../api.js';
import { useStore } from '../store.jsx';

export default function Cart() {
  const { cart, setQty, clear, user } = useStore();
  const [ship, setShip] = useState({ name: user?.name || '', phone: '', address: '', city: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const go = useNavigate();

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = subtotal >= 3000 ? 0 : 200;

  const order = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      await api('/orders', { method: 'POST', body: { items: cart, shipping: ship } });
      clear();
      go('/orders', { state: { placed: true } });
    } catch (err) { setError(err.message); }
    setBusy(false);
  };

  if (!cart.length) return <div className="card center"><h2>Cart khali hai 🧺</h2><Link className="btn" to="/shop">Shopping karein</Link></div>;

  return (
    <div className="cart">
      <section>
        <h2>Aapka Cart</h2>
        {cart.map((i) => (
          <div className="card row" key={i.product + i.size}>
            <Art item={i} />
            <div className="grow"><b>{i.name}</b><br />Size {i.size} · {rs(i.price)}</div>
            <div className="qty">
              <button aria-label="Kam karein" onClick={() => setQty(i.product, i.size, i.qty - 1)}>−</button>
              <b>{i.qty}</b>
              <button aria-label="Zyada karein" onClick={() => setQty(i.product, i.size, i.qty + 1)}>+</button>
              <button aria-label="Hatayein" onClick={() => setQty(i.product, i.size, 0)}>🗑</button>
            </div>
          </div>
        ))}
      </section>
      <aside className="card">
        <h3>Order Summary</h3>
        <p>Items: <b>{rs(subtotal)}</b></p>
        <p>Delivery: <b>{delivery ? rs(delivery) : 'Free'}</b></p>
        <p className="price">Total: {rs(subtotal + delivery)}</p>
        {!user ? <Link className="btn" to="/login">Order ke liye login karein</Link> : (
          <form onSubmit={order}>
            {[['name', 'Naam'], ['phone', 'Phone (03XXXXXXXXX)'], ['address', 'Ghar ka address'], ['city', 'Shehar']].map(([k, label]) => (
              <input key={k} required placeholder={label} aria-label={label} value={ship[k]} onChange={(e) => setShip({ ...ship, [k]: e.target.value })} />
            ))}
            <p>💵 Payment: Cash on Delivery</p>
            {error && <p className="error">{error}</p>}
            <button className="btn" disabled={busy}>{busy ? 'Bhej rahe hain...' : 'Order Place Karein'}</button>
          </form>
        )}
      </aside>
    </div>
  );
}
