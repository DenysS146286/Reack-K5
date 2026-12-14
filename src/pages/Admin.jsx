import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { getZajecia, createZajecie, updateZajecie, deleteZajecie } from '../api/zajecia.js';
import ZajeciaModal from '../components/ZajeciaModal.jsx';

// CRUD + dialog + API (wymaganie 4.5)
export default function Admin() {
  const { user } = useAuth();
  const [zajecia, setZajecia] = useState([]);
  const [error, setError] = useState('');
  // modal = null (zamknięty) albo { mode, zajecie }
  const [modal, setModal] = useState(null);

  function loadData() {
    getZajecia()
      .then(setZajecia)
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleConfirm(form) {
    try {
      if (modal.mode === 'create') await createZajecie(form);
      if (modal.mode === 'edit') await updateZajecie(form.id, form);
      if (modal.mode === 'delete') await deleteZajecie(modal.zajecie.id);
      setModal(null);
      loadData(); // odświeżenie danych z serwera po operacji
    } catch (err) {
      setError(err.message);
    }
  }

  if (user.rola !== 'admin') {
    return <p className="error">Brak uprawnień administratora.</p>;
  }

  return (
    <div>
      <h1>Panel administratora</h1>
      {error && <p className="error">{error}</p>}
      <button onClick={() => setModal({ mode: 'create', zajecie: null })}>Dodaj</button>

      <table>
        <thead>
          <tr>
            <th>Przedmiot</th><th>Typ</th><th>Prowadzący</th><th>Sala</th>
            <th>Termin</th><th>Akcje</th>
          </tr>
        </thead>
        <tbody>
          {zajecia.map((z) => (
            <tr key={z.id}>
              <td>{z.przedmiot}</td>
              <td>{z.typ}</td>
              <td>{z.prowadzacy}</td>
              <td>{z.sala}</td>
              <td>{z.dzien} {z.godzOd}-{z.godzDo}</td>
              <td className="card-actions">
                <button onClick={() => setModal({ mode: 'edit', zajecie: z })}>Edytuj</button>
                <button className="danger" onClick={() => setModal({ mode: 'delete', zajecie: z })}>Usuń</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {modal && (
        <ZajeciaModal
          mode={modal.mode}
          zajecie={modal.zajecie}
          onClose={() => setModal(null)}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
}
