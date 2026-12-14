import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h1>Plany zajęć</h1>
      <p>Aplikacja do przeglądania i zarządzania planem zajęć na uczelni.</p>
      <Link to="/zajecia">Zobacz plan zajęć</Link> lub <Link to="/login">zaloguj się</Link>.
    </div>
  );
}
