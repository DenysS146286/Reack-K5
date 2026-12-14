const BASE = 'http://localhost:3001/users';

// Uproszczone logowanie: szukamy użytkownika o podanym loginie i haśle.
export async function loginRequest(login, haslo) {
  const params = new URLSearchParams({ login, haslo });
  const res = await fetch(`${BASE}?${params}`);
  if (!res.ok) {
    throw new Error(`Błąd API: ${res.status}`);
  }
  const users = await res.json();
  if (users.length === 0) {
    throw new Error('Nieprawidłowy login lub hasło');
  }
  const { haslo: _pominiete, ...user } = users[0];
  return user;
}
