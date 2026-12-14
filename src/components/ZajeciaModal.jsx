import { useState } from 'react';
import ZajeciaFields, { EMPTY_ZAJECIE, validateZajecie } from './ZajeciaFields.jsx';

// Jeden modal dla trzech trybów: 'create' | 'edit' | 'delete'
export default function ZajeciaModal({ mode, zajecie, onClose, onConfirm }) {
  // Kopia danych - edycja nie zmienia rekordu na liście przed zapisem
  const [form, setForm] = useState(zajecie ? { ...zajecie } : EMPTY_ZAJECIE);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (mode !== 'delete') {
      const newErrors = validateZajecie(form);
      setErrors(newErrors);
      if (Object.keys(newErrors).length > 0) return;
    }
    onConfirm(form);
  }

  const titles = { create: 'Dodaj zajęcia', edit: 'Edytuj zajęcia', delete: 'Usuń zajęcia' };

  return (
    <div className="modal-backdrop">
      <form className="modal" onSubmit={handleSubmit}>
        <h2>{titles[mode]}</h2>

        {mode === 'delete' ? (
          <p>Czy na pewno usunąć „{zajecie.przedmiot}” ({zajecie.typ}, {zajecie.dzien})?</p>
        ) : ( <ZajeciaFields data={form} errors={errors} onChange={handleChange} /> )}

        <div className="modal-actions">
          <button type="button" className="secondary" onClick={onClose}>Anuluj</button>
          <button type="submit" className={mode === 'delete' ? 'danger' : ''}>
            {mode === 'delete' ? 'Usuń' : 'Zapisz'}
          </button>
        </div>
      </form>
    </div>
  );
}
