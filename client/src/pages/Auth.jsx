import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useStore } from '../store.jsx';

export default function Auth() {
  const [signup, setSignup] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useStore();
  const go = useNavigate();
  const field = (k) => ({ value: form[k], required: true, onChange: (e) => setForm({ ...form, [k]: e.target.value }) });

  const submit = async (e) => {
    e.preventDefault();
    try {
      login(await api(signup ? '/auth/register' : '/auth/login', { method: 'POST', body: form }));
      go(-1);
    } catch (err) { setError(err.message); }
  };

  return (
    <form className="card auth" onSubmit={submit}>
      <h2>{signup ? 'Account banayein 🎈' : 'Login karein 👋'}</h2>
      {signup && <input placeholder="Naam" {...field('name')} />}
      <input type="email" placeholder="Email" {...field('email')} />
      <input type="password" placeholder="Password" minLength={6} {...field('password')} />
      {error && <p className="error">{error}</p>}
      <button className="btn">{signup ? 'Sign Up' : 'Login'}</button>
      <button type="button" className="link" onClick={() => { setSignup(!signup); setError(''); }}>
        {signup ? 'Pehle se account hai? Login' : 'Naya account banayein'}
      </button>
    </form>
  );
}
