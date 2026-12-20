import { Link } from 'react-router-dom';
import Art from './Art.jsx';
import { rs } from '../api.js';

export default function ProductCard({ p }) {
  return (
    <Link to={`/product/${p._id}`} className="card product">
      <Art item={p} />
      <span className="tag">{p.category}</span>
      <h3>{p.name}</h3>
      <p className="price">{rs(p.price)}</p>
      {p.stock === 0 && <p className="error">Stock khatam</p>}
    </Link>
  );
}
