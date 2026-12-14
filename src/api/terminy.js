const BASE = 'http://localhost:3001/terminy';

async function request(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    throw new Error(`Błąd API: ${res.status}`);
  }
  return res.json();
}

const jsonOptions = (method, data) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});

// Tylko terminy zalogowanego użytkownika
export const getTerminyUzytkownika = (userId) => request(`${BASE}?userId=${userId}`);

export const createTermin = (data) => request(BASE, jsonOptions('POST', data));

export const updateTermin = (id, data) => request(`${BASE}/${id}`, jsonOptions('PUT', data));

export const deleteTermin = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
