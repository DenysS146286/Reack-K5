import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div>
      <h1>404 - Nie znaleziono strony</h1>
      <Link to="/">Wróć na stronę główną</Link>
    </div>
  );
}
