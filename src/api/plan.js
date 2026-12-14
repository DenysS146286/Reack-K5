// Prywatny plan zalogowanego użytkownika (katalog kart w Dashboardzie).
// Każdy wpis ma pole userId - użytkownik widzi i zmienia tylko swoje wpisy.
const BASE = 'http://localhost:3001/plan';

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

export const getPlan = (userId) => request(`${BASE}?userId=${userId}`);

export const createPlanItem = (data) => request(BASE, jsonOptions('POST', data));

export const updatePlanItem = (id, data) =>
  request(`${BASE}/${id}`, jsonOptions('PUT', data));

export const deletePlanItem = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
