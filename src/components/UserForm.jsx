import { useState } from 'react';

const emptyUser = { name: '', email: '', phone: '', active: true };

export default function UserForm({ user, onSubmit, onCancel }) {
  const [form, setForm] = useState(user ?? emptyUser);
  const isEdit = Boolean(user);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSubmit(form);
    if (ok && !isEdit) setForm(emptyUser);
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <label>
        Ім'я
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>
      <label>
        Email
        <input type="email" name="email" value={form.email} onChange={handleChange} required />
      </label>
      <label>
        Телефон
        <input name="phone" value={form.phone} onChange={handleChange} />
      </label>
      <label className="checkbox">
        <input type="checkbox" name="active" checked={form.active} onChange={handleChange} />
        Активний
      </label>

      <div className="actions">
        <button type="submit">{isEdit ? 'Зберегти зміни (PUT)' : 'Додати (POST)'}</button>
        {isEdit && (
          <button type="button" onClick={onCancel}>Скасувати</button>
        )}
      </div>
    </form>
  );
}
