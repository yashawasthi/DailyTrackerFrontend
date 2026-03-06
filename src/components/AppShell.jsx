import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

export default function AppShell({ children, title, subtitle }) {
  const { logout, user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <Link className="brand" to="/dashboard">
            Daily Momentum
          </Link>
          <p className="welcome">Welcome back, {user?.name}</p>
        </div>
        <div className="topbar-actions">
          <button className="button ghost" onClick={toggleTheme} type="button">
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
          <button className="button" onClick={handleLogout} type="button">
            Logout
          </button>
        </div>
      </header>

      <nav className="tabs">
        <NavLink className={({ isActive }) => (isActive ? 'tab active' : 'tab')} to="/dashboard">
          Dashboard
        </NavLink>
        <NavLink className={({ isActive }) => (isActive ? 'tab active' : 'tab')} to="/heatmaps">
          Heatmaps
        </NavLink>
      </nav>

      <section className="page-header">
        <h1>{title}</h1>
        {subtitle ? <p>{subtitle}</p> : null}
      </section>

      <main>{children}</main>
    </div>
  );
}
