export default function UserList({ users, selectedId, onEdit, onToggleActive, onDelete }) {
  if (users.length === 0) return <p>Користувачів немає.</p>;

  return (
    <ul className="user-list">
      {users.map((user) => (
        <li key={user.id} className={user.id === selectedId ? 'selected' : ''}>
          <div className="user-info">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
            <span>{user.phone}</span>
            <span className={user.active ? 'badge active' : 'badge'}>
              {user.active ? 'Активний' : 'Неактивний'}
            </span>
          </div>
          <div className="actions">
            <button onClick={() => onEdit(user)}>Редагувати</button>
            <button onClick={() => onToggleActive(user)}>
              {user.active ? 'Деактивувати' : 'Активувати'}
            </button>
            <button className="danger" onClick={() => onDelete(user)}>Видалити</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
