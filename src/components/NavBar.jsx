import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <nav>
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/contact">Contact</NavLink>
      <NavLink to="/zajecia">Zajęcia</NavLink>
      {user && <NavLink to="/dashboard">Dashboard</NavLink>}
      {user?.rola === 'admin' && <NavLink to="/admin">Panel admina</NavLink>}
      <span className="spacer" />
      {user ? (
        <>
          <span className="user">{user.imie}</span>
          <button className="secondary" onClick={handleLogout}>Wyloguj</button>
        </>
      ) : ( <NavLink to="/login">Zaloguj</NavLink>)}
    </nav>
  );
}
