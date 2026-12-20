import { createContext, useContext, useEffect, useState } from 'react';

const Store = createContext();
export const useStore = () => useContext(Store);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => load('user', null));
  const [cart, setCart] = useState(() => load('cart', []));
  const [toast, setToast] = useState('');

  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const login = ({ token, user }) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
  };
  const logout = () => { localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null); };

  const same = (a, id, size) => a.product === id && a.size === size;
  const add = (p, size) => {
    setCart((c) => c.some((i) => same(i, p._id, size))
      ? c.map((i) => same(i, p._id, size) ? { ...i, qty: Math.min(i.qty + 1, 20) } : i)
      : [...c, { product: p._id, name: p.name, price: p.price, color: p.color, type: p.type, image: p.image, size, qty: 1 }]);
    setToast(`${p.name} cart mein add ho gaya 🎉`);
  };
  const setQty = (id, size, qty) => setCart((c) => qty < 1
    ? c.filter((i) => !same(i, id, size))
    : c.map((i) => same(i, id, size) ? { ...i, qty: Math.min(qty, 20) } : i));
  const clear = () => setCart([]);

  return (
    <Store.Provider value={{ user, login, logout, cart, add, setQty, clear }}>
      {children}
      {toast && <div className="toast" role="status">{toast}</div>}
    </Store.Provider>
  );
}
