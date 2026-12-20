import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { api, rs } from '../api.js';

export default function Orders() {
  const { state } = useLocation();
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api('/orders/mine').then(setOrders).catch((e) => setError(e.message)); }, []);

  return (
    <>
      <h2>Mere Orders 📦</h2>
      {state?.placed && <p className="success">🎉 Shukriya! Aapka order mil gaya.</p>}
      {error && <p className="error">{error}</p>}
      {orders?.length === 0 && <p>Abhi koi order nahi.</p>}
      {orders?.map((o) => (
        <div className="card" key={o._id}>
          <b>Order #{o._id.slice(-6)}</b> <span className="tag">{o.status}</span>
          <p>{o.items.map((i) => `${i.name} (${i.size}) × ${i.qty}`).join(', ')}</p>
          <p className="price">{rs(o.total)}</p>
        </div>
      ))}
    </>
  );
}
