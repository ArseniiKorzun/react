import { useEffect, useState } from 'react';
import { getUsers, createUser, updateUser, patchUser, deleteUser } from './api/usersApi.js';
import UserList from './components/UserList.jsx';
import UserForm from './components/UserForm.jsx';

export default function App() {
  const [users, setUsers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getUsers()
      .then(setUsers)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  // Обгортка: показує помилку і повертає true/false для успіху операції
  const run = async (fn) => {
    setError('');
    try {
      await fn();
      return true;
    } catch (e) {
      setError(e.response?.data?.message || e.message);
      return false;
    }
  };

  const handleCreate = (data) =>
    run(async () => {
      const user = await createUser(data);
      setUsers((prev) => [...prev, user]);
    });

  const handleUpdate = (data) =>
    run(async () => {
      const user = await updateUser(selected.id, data);
      setUsers((prev) => prev.map((u) => (u.id === user.id ? user : u)));
      setSelected(null);
    });

  const handleToggleActive = (user) =>
    run(async () => {
      const updated = await patchUser(user.id, { active: !user.active });
      setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
      if (selected?.id === updated.id) setSelected(updated);
    });

  const handleDelete = (user) => {
    if (!window.confirm(`Видалити користувача «${user.name}»?`)) return;
    run(async () => {
      await deleteUser(user.id);
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      if (selected?.id === user.id) setSelected(null);
    });
  };

  return (
    <main className="container">
      <h1>Керування користувачами</h1>
      {error && <div className="error">{error}</div>}

      <div className="layout">
        <section>
          <h2>Список користувачів</h2>
          {loading ? (
            <p>Завантаження...</p>
          ) : (
            <UserList
              users={users}
              selectedId={selected?.id}
              onEdit={setSelected}
              onToggleActive={handleToggleActive}
              onDelete={handleDelete}
            />
          )}
        </section>

        <section>
          <h2>{selected ? `Редагування: ${selected.name}` : 'Додавання користувача'}</h2>
          <UserForm
            key={selected?.id ?? 'new'}
            user={selected}
            onSubmit={selected ? handleUpdate : handleCreate}
            onCancel={() => setSelected(null)}
          />
        </section>
      </div>
    </main>
  );
}
