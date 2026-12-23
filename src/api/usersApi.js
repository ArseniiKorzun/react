import axios from 'axios';

const API_URL = 'http://localhost:3001/users';

// GET — через нативний fetch
export async function getUsers() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error(`Помилка завантаження: ${res.status}`);
  return res.json();
}

// POST — створення користувача
export const createUser = (data) => axios.post(API_URL, data).then((r) => r.data);

// PUT — повна заміна даних користувача
export const updateUser = (id, data) => axios.put(`${API_URL}/${id}`, data).then((r) => r.data);

// PATCH — часткова зміна даних
export const patchUser = (id, data) => axios.patch(`${API_URL}/${id}`, data).then((r) => r.data);

// DELETE — видалення користувача
export const deleteUser = (id) => axios.delete(`${API_URL}/${id}`);
