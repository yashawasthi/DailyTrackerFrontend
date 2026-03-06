import { useState } from 'react';

const initialState = { name: '', email: '', password: '' };

export default function AuthForm({ mode, onSubmit, loading }) {
  const [form, setForm] = useState(initialState);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {mode === 'signup' ? (
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
      ) : null}
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} required />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required
          minLength={6}
        />
      </label>
      <button className="button full" disabled={loading} type="submit">
        {loading ? 'Please wait...' : mode === 'signup' ? 'Create account' : 'Sign in'}
      </button>
    </form>
  );
}
