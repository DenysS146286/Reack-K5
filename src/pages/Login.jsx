import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ login: '', haslo: '' });
  const [error, setError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.login.trim() || !form.haslo.trim()) {
      setError('Wypełnij oba pola');
      return;
    }
    try {
      await login(form.login, form.haslo);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 320 }}>
      <h1>Logowanie</h1>
      <label>
        Login
        <input name="login" value={form.login} onChange={handleChange} />
      </label>
      <label>
        Hasło
        <input type="password" name="haslo" value={form.haslo} onChange={handleChange} />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit">Zaloguj</button>
      <p>Konta testowe: student/student, admin/admin</p>
    </form>
  );
}
