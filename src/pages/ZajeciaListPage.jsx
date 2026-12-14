import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getZajecia } from '../api/zajecia.js';

export default function ZajeciaListPage() {
  const [zajecia, setZajecia] = useState([]);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q') || '';

  useEffect(() => {
    getZajecia()
      .then(setZajecia)
      .catch((err) => setError(err.message));
  }, []);

  function handleSearch(e) {
    const value = e.target.value;
    // pusty parametr usuwamy z URL
    setSearchParams(value ? { q: value } : {});
  }

  const fraza = q.toLowerCase();
  const filtered = zajecia.filter(
    (z) =>
      z.przedmiot.toLowerCase().includes(fraza) ||
      z.prowadzacy.toLowerCase().includes(fraza)
  );

  return (
    <div>
      <h1>Plan zajęć</h1>
      <input placeholder="Szukaj przedmiotu lub prowadzącego..." value={q} onChange={handleSearch} />
      {error && <p className="error">{error}</p>}
      <table>
        <thead>
          <tr><th>Przedmiot</th><th>Typ</th><th>Dzień</th><th>Godziny</th><th></th></tr>
        </thead>
        <tbody>
          {filtered.map((z) => (
            <tr key={z.id}>
              <td>{z.przedmiot}</td>
              <td>{z.typ}</td>
              <td>{z.dzien}</td>
              <td>{z.godzOd}-{z.godzDo}</td>
              <td><Link to={`/zajecia/${z.id}`}>Szczegóły</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && !error && <p>Brak wyników.</p>}
    </div>
  );
}
