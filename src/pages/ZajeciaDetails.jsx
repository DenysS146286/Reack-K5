import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getZajecie } from '../api/zajecia.js';

export default function ZajeciaDetails() {
  const { id } = useParams();
  const [zajecie, setZajecie] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    getZajecie(id)
      .then(setZajecie)
      .catch(() => setError('Nie znaleziono zajęć o podanym ID'));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!zajecie) return <p>Ładowanie...</p>;

  return (
    <div>
      <h1>{zajecie.przedmiot}</h1>
      <p>Typ: {zajecie.typ}</p>
      <p>Prowadzący: {zajecie.prowadzacy}</p>
      <p>Sala: {zajecie.sala}</p>
      <p>Termin: {zajecie.dzien}, {zajecie.godzOd}-{zajecie.godzDo}</p>
      <Link to="/zajecia">Powrót do listy</Link>
    </div>
  );
}
