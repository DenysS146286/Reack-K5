import { useState } from 'react';

const EMPTY = { tytul: '', typ: 'kolokwium', przedmiot: '', data: '', opis: '' };
const TYPY = ['kolokwium', 'egzamin', 'projekt', 'sprawozdanie'];

export default function TerminyForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    if (!form.tytul.trim()) newErrors.tytul = 'Podaj tytuł';
    if (!form.przedmiot.trim()) newErrors.przedmiot = 'Podaj przedmiot';
    if (!form.data) newErrors.data = 'Podaj datę';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    await onAdd(form);
    setForm(EMPTY);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Dodaj termin</h3>
      <div className="form-grid">
        <label>
          Tytuł
          <input name="tytul" value={form.tytul} onChange={handleChange} />
          {errors.tytul && <span className="error">{errors.tytul}</span>}
        </label>
        <label>
          Typ
          <select name="typ" value={form.typ} onChange={handleChange}>
            {TYPY.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
        <label>
          Przedmiot
          <input name="przedmiot" value={form.przedmiot} onChange={handleChange} />
          {errors.przedmiot && <span className="error">{errors.przedmiot}</span>}
        </label>
        <label>
          Data
          <input type="date" name="data" value={form.data} onChange={handleChange} />
          {errors.data && <span className="error">{errors.data}</span>}
        </label>
        <label>
          Opis
          <input name="opis" value={form.opis} onChange={handleChange} />
        </label>
      </div>
      <button type="submit">Dodaj</button>
    </form>
  );
}
