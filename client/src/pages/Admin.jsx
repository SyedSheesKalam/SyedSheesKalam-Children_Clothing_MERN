import { useEffect, useState } from 'react';
import { api, rs } from '../api.js';

const empty = { name: '', description: '', category: 'Boys', type: 'shirt', color: '#ff5d8f', image: '', price: '', sizes: '2-3Y, 4-5Y, 6-7Y', stock: 10 };

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(empty);
  const [id, setId] = useState(null);
  const [error, setError] = useState('');

  const load = () => Promise.all([api('/products'), api('/orders')])
    .then(([p, o]) => { setProducts(p); setOrders(o); })
    .catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const run = async (fn) => {
    try { setError(''); await fn(); await load(); } catch (e) { setError(e.message); }
  };
  const reset = () => { setForm(empty); setId(null); };
  const save = (e) => {
    e.preventDefault();
    const body = { ...form, sizes: form.sizes.split(',').map((s) => s.trim()).filter(Boolean) };
    run(async () => {
      await api(id ? `/products/${id}` : '/products', { method: id ? 'PUT' : 'POST', body });
      reset();
    });
  };
  const bind = (k) => ({ value: form[k], 'aria-label': k, onChange: (e) => setForm({ ...form, [k]: e.target.value }) });

  return (
    <>
      <h2>Admin Panel ⚙️</h2>
      {error && <p className="error">{error}</p>}
      <form className="card adminform" onSubmit={save}>
        <input required placeholder="Product ka naam" {...bind('name')} />
        <input required type="number" min="1" placeholder="Qeemat (Rs)" {...bind('price')} />
        <input required type="number" min="0" placeholder="Stock" {...bind('stock')} />
        <select {...bind('category')}><option>Boys</option><option>Girls</option><option>Baby</option></select>
        <select {...bind('type')}>{['shirt', 'frock', 'romper', 'hoodie', 'pants'].map((t) => <option key={t}>{t}</option>)}</select>
        <input type="color" {...bind('color')} />
        <input placeholder="Sizes (comma se)" {...bind('sizes')} />
        <input placeholder="Image URL (optional)" {...bind('image')} />
        <input placeholder="Description" {...bind('description')} />
        <button className="btn">{id ? 'Update' : 'Add Product'}</button>
        {id && <button type="button" className="link" onClick={reset}>Cancel</button>}
      </form>

      <h3>Products ({products.length})</h3>
      {products.map((p) => (
        <div className="card row" key={p._id}>
          <div className="grow"><b>{p.name}</b> · {rs(p.price)} · stock {p.stock}</div>
          <button onClick={() => { setId(p._id); setForm({ ...empty, ...p, sizes: p.sizes.join(', ') }); window.scrollTo(0, 0); }}>Edit</button>
          <button onClick={() => confirm(`${p.name} delete karein?`) && run(() => api(`/products/${p._id}`, { method: 'DELETE' }))}>Delete</button>
        </div>
      ))}

      <h3>Orders ({orders.length})</h3>
      {orders.map((o) => (
        <div className="card row" key={o._id}>
          <div className="grow">
            <b>#{o._id.slice(-6)}</b> · {o.shipping.name} · {o.shipping.phone} · {rs(o.total)}<br />
            {o.shipping.address}, {o.shipping.city}<br />
            {o.items.map((i) => `${i.name} (${i.size}) × ${i.qty}`).join(', ')}
          </div>
          <select aria-label="Status" value={o.status} disabled={o.status === 'Cancelled'}
            onChange={(e) => run(() => api(`/orders/${o._id}/status`, { method: 'PUT', body: { status: e.target.value } }))}>
            {['Pending', 'Shipped', 'Delivered', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      ))}
    </>
  );
}
