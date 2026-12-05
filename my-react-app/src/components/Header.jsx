import { Link, NavLink } from 'react-router-dom';
import { ACCENTS, useTheme } from '../context/ThemeContext.jsx';
import styles from './Header.module.css';

export default function Header() {
  const { mode, accent, dispatch } = useTheme();

  const linkClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo}>
          my<span>.</span>portfolio
        </Link>

        <nav className={styles.nav} aria-label="Main">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/projects" className={linkClass}>
            Projects
          </NavLink>
        </nav>

        <div className={styles.controls}>
          {ACCENTS.map((name) => (
            <button
              key={name}
              type="button"
              aria-label={`Use ${name} accent`}
              aria-pressed={accent === name}
              className={`${styles.dot} accent-dot--${name} ${
                accent === name ? styles.dotSelected : ''
              }`}
              onClick={() => dispatch({ type: 'SET_ACCENT', payload: name })}
            />
          ))}

          <button
            type="button"
            className={styles.toggle}
            aria-label="Toggle dark mode"
            onClick={() => dispatch({ type: 'TOGGLE_MODE' })}
          >
            {mode === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </header>
  );
}

