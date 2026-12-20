import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Art from '../components/Art.jsx';
import { api, rs } from '../api.js';
import { useStore } from '../store.jsx';

export default function Product() {
  const { id } = useParams();
  const { add } = useStore();
  const [p, setP] = useState(null);
  const [size, setSize] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api('/products/' + id).then((d) => { setP(d); setSize(d.sizes[0]); }).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!p) return <p>Load ho raha hai...</p>;

  return (
    <div className="detail card">
      <Art item={p} />
      <div>
        <Link to="/shop">← Wapas shop</Link>
        <h2>{p.name}</h2>
        <p className="price">{rs(p.price)}</p>
        <p>{p.description}</p>
        <h4>Size chunein</h4>
        <div className="sizes">
          {p.sizes.map((s) => <button key={s} className={s === size ? 'on' : ''} onClick={() => setSize(s)}>{s}</button>)}
        </div>
        <p>{p.stock > 0 ? `${p.stock} stock mein` : 'Stock khatam'}</p>
        <button className="btn" disabled={!p.stock} onClick={() => add(p, size)}>Add to Cart 🛒</button>
      </div>
    </div>
  );
}
