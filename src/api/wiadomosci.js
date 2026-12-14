const BASE = 'http://localhost:3001/wiadomosci';

export async function sendWiadomosc(data) {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    throw new Error(`Błąd API: ${res.status}`);
  }
  return res.json();
}
