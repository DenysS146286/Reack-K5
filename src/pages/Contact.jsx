import { useState } from 'react';
import { sendWiadomosc } from '../api/wiadomosci.js';

const EMPTY = { imie: '', email: '', tresc: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    if (!form.imie.trim()) newErrors.imie = 'Podaj imię';
    if (!form.email.trim()) newErrors.email = 'Podaj e-mail';
    if (!form.tresc.trim()) newErrors.tresc = 'Wpisz wiadomość';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      await sendWiadomosc(form);
      setStatus('Wiadomość wysłana');
      setForm(EMPTY);
    } catch {
      setStatus('Nie udało się wysłać wiadomości');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Kontakt</h1>
      <label>
        Imię
        <input name="imie" value={form.imie} onChange={handleChange} />
        {errors.imie && <span className="error">{errors.imie}</span>}
      </label>
      <label>
        E-mail
        <input name="email" value={form.email} onChange={handleChange} />
        {errors.email && <span className="error">{errors.email}</span>}
      </label>
      <label>
        Wiadomość
        <textarea name="tresc" value={form.tresc} onChange={handleChange} />
        {errors.tresc && <span className="error">{errors.tresc}</span>}
      </label>
      <button type="submit">Wyślij</button>
      {status && <p>{status}</p>}
    </form>
  );
}
