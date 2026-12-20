import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { api } from '../api.js';

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const query = params.toString();

  useEffect(() => {
    let live = true;
    api('/products?' + query)
      .then((d) => live && (setItems(d), setError('')))
      .catch((e) => live && setError(e.message));
    return () => { live = false; };
  }, [query]);

  const set = (k, v) => {
    const next = new URLSearchParams(params);
    v ? next.set(k, v) : next.delete(k);
    setParams(next, { replace: true });
  };

  return (
    <>
      <h2>Hamari Dukaan 🛍️</h2>
      <div className="filters">
        <input placeholder="Kapre dhoondein..." value={params.get('search') || ''} onChange={(e) => set('search', e.target.value)} />
        <select value={params.get('category') || ''} onChange={(e) => set('category', e.target.value)}>
          <option value="">Sab categories</option><option>Boys</option><option>Girls</option><option>Baby</option>
        </select>
        <select value={params.get('sort') || ''} onChange={(e) => set('sort', e.target.value)}>
          <option value="">Naye pehle</option>
          <option value="low">Qeemat: kam se zyada</option>
          <option value="high">Qeemat: zyada se kam</option>
        </select>
      </div>
      {error && <p className="error">{error}</p>}
      {!items && !error && <p>Load ho raha hai...</p>}
      {items?.length === 0 && <p>Koi product nahi mila.</p>}
      <div className="grid">{items?.map((p) => <ProductCard key={p._id} p={p} />)}</div>
    </>
  );
}
