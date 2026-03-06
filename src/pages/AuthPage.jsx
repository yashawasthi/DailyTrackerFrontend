import { useState } from 'react';
import AuthForm from '../components/AuthForm.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function AuthPage() {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (form) => {
    setLoading(true);
    setError('');

    try {
      if (mode === 'signup') {
        await signup(form);
      } else {
        await login(form);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Daily Momentum</h1>
        <p>Track your habits, answer daily prompts, and measure consistency with heatmaps.</p>
        <div className="switch-row">
          <button
            className={mode === 'login' ? 'button' : 'button ghost'}
            onClick={() => setMode('login')}
            type="button"
          >
            Login
          </button>
          <button
            className={mode === 'signup' ? 'button' : 'button ghost'}
            onClick={() => setMode('signup')}
            type="button"
          >
            Sign up
          </button>
        </div>
        {error ? <p className="error-text">{error}</p> : null}
        <AuthForm mode={mode} onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}
