import { useEffect } from 'react';
import { Routes, Route, NavLink, Link, Navigate, useLocation } from 'react-router-dom';
import Background from './components/Background.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Product from './pages/Product.jsx';
import Cart from './pages/Cart.jsx';
import Auth from './pages/Auth.jsx';
import Orders from './pages/Orders.jsx';
import Admin from './pages/Admin.jsx';
import { useStore } from './store.jsx';

export default function App() {
  const { user, logout, cart } = useStore();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <Background />
      <header>
        <Link to="/" className="logo">{'Pochuk'.split('').map((c, i) => <span key={i}>{c}</span>)}</Link>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/cart">🛒 Cart <b className="badge">{count}</b></NavLink>
          {user && <NavLink to="/orders">My Orders</NavLink>}
          {user?.isAdmin && <NavLink to="/admin">Admin</NavLink>}
          {user ? <button className="link" onClick={logout}>Logout</button> : <NavLink to="/login">Login</NavLink>}
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/orders" element={user ? <Orders /> : <Navigate to="/login" />} />
          <Route path="/admin" element={user?.isAdmin ? <Admin /> : <Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <footer>© {new Date().getFullYear()} Pochuk · Nanhe bachon ke liye bara pyaar 💛</footer>
    </>
  );
}
