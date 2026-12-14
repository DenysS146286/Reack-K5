const BASE = 'http://localhost:3001/zajecia';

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

export const getZajecia = () => request(BASE);

export const getZajecie = (id) => request(`${BASE}/${id}`);

export const createZajecie = (data) => request(BASE, jsonOptions('POST', data));

export const updateZajecie = (id, data) =>
  request(`${BASE}/${id}`, jsonOptions('PUT', data));

export const deleteZajecie = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
