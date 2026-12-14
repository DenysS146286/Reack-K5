import { useState } from 'react';

export default function TerminyItem({ termin, onToggle, onDelete }) {
  const [expanded, setExpanded] = useState(false);

  // stopPropagation, żeby klik w przycisk nie rozwijał karty
  function handleToggle(e) {
    e.stopPropagation();
    onToggle(termin);
  }

  function handleDelete(e) {
    e.stopPropagation();
    onDelete(termin.id);
  }

  return (
    <div
      className={`card ${termin.typ} ${termin.wykonane ? 'done' : ''}`}
      onClick={() => setExpanded(!expanded)}
    >
      <span className={`badge ${termin.typ}`}>{termin.typ}</span>
      <h3>{termin.tytul}</h3>
      <div>{termin.przedmiot}, {termin.data}</div>

      {expanded && <p>{termin.opis || 'Brak opisu'}</p>}

      <div className="card-actions">
        <button onClick={handleToggle}>
          {termin.wykonane ? 'Oznacz jako niewykonane' : 'Oznacz jako wykonane'}
        </button>
        <button className="danger" onClick={handleDelete}>Usuń</button>
      </div>
    </div>
  );
}
