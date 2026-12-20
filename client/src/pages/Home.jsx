import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import Art from '../components/Art.jsx';
import { api } from '../api.js';

export default function Home() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => { api('/products').then((d) => setItems(d.slice(0, 8))).catch((e) => setError(e.message)); }, []);

  return (
    <>
      <section className="hero">
        <div>
          <h1>Chhote log,<br /><em>bara style!</em></h1>
          <p>Pochuk par bachon ke rangeen, naram aur aaram-deh kapre. Rs 3,000 se upar delivery free.</p>
          <Link to="/shop" className="btn">Abhi Shopping Karein →</Link>
        </div>
        <div className="float">
          <Art item={{ type: 'frock', color: '#ff5d8f', name: 'Frock' }} />
          <Art item={{ type: 'hoodie', color: '#3a86ff', name: 'Hoodie' }} />
          <Art item={{ type: 'romper', color: '#06d6a0', name: 'Romper' }} />
        </div>
      </section>
      <div className="marquee"><div>
        {'🎈 Cash on Delivery  ⭐ Naram Kapra  🚚 Rs 3,000+ par Free Delivery  🧸 Naya Collection  '.repeat(4)}
      </div></div>
      <section className="cats">
        {[['Boys', '👦'], ['Girls', '👧'], ['Baby', '👶']].map(([c, e]) => (
          <Link key={c} to={`/shop?category=${c}`} className={`cat ${c}`}><span>{e}</span>{c}</Link>
        ))}
      </section>
      <h2>Naye Kapre ✨</h2>
      {error && <p className="error">{error}</p>}
      <div className="grid">{items.map((p) => <ProductCard key={p._id} p={p} />)}</div>
    </>
  );
}
