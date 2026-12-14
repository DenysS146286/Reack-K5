import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { getTerminyUzytkownika, createTermin, updateTermin, deleteTermin } from '../api/terminy.js';
import TerminyForm from '../components/TerminyForm.jsx';
import TerminyList from '../components/TerminyList.jsx';
import Stats from '../components/Stats.jsx';

// Katalog kart (wymaganie 4.4) - osobiste terminy zalogowanego użytkownika
export default function Dashboard() {
  const { user } = useAuth();
  const [terminy, setTerminy] = useState([]);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');

  useEffect(() => {
    getTerminyUzytkownika(user.id)
      .then(setTerminy)
      .catch((err) => setError(err.message));
  }, [user.id]);

  async function handleAdd(data) {
    const created = await createTermin({ ...data, userId: user.id, wykonane: false });
    setTerminy([...terminy, created]); // nowa tablica, bez push
  }

  async function handleToggle(termin) {
    const updated = await updateTermin(termin.id, { ...termin, wykonane: !termin.wykonane });
    setTerminy(terminy.map((t) => (t.id === updated.id ? updated : t)));
  }

  async function handleDelete(id) {
    await deleteTermin(id);
    setTerminy(terminy.filter((t) => t.id !== id));
  }

  const visible = terminy.filter((t) => {
    if (filter === 'active') return !t.wykonane;
    if (filter === 'done') return t.wykonane;
    return true;
  });

  const filters = [
    { key: 'all', label: 'Wszystkie' },
    { key: 'active', label: 'Aktywne' },
    { key: 'done', label: 'Wykonane' },
  ];

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Witaj, {user.imie}! Twoje terminy (kolokwia, egzaminy, projekty):</p>
      {error && <p className="error">{error}</p>}

      <TerminyForm onAdd={handleAdd} />
      <Stats terminy={terminy} />

      <div className="toolbar">
        {filters.map((f) => (
          <button
            key={f.key}
            className={filter === f.key ? 'active-filter' : ''}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <TerminyList terminy={visible} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}
