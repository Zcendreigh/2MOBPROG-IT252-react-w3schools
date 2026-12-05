import { createContext, useContext, useEffect, useReducer, useMemo } from 'react';

export const ACCENTS = ['indigo', 'teal', 'rose', 'amber'];

const STORAGE_KEY = 'portfolio-theme';

const defaultState = { mode: 'light', accent: 'indigo' };

// ---------- Reducer ----------
function themeReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_MODE':
      return { ...state, mode: state.mode === 'light' ? 'dark' : 'light' };
    case 'SET_ACCENT':
      return ACCENTS.includes(action.payload)
        ? { ...state, accent: action.payload }
        : state;
    case 'RESET':
      return defaultState;
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

// Lazy initialiser: read saved theme, else follow the OS preference
function init() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved?.mode && saved?.accent) return saved;
  } catch {
    /* ignore corrupt storage */
  }
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  return { ...defaultState, mode: prefersDark ? 'dark' : 'light' };
}

// ---------- Context ----------
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, undefined, init);

  // Sync state -> <html data-theme data-accent> and localStorage
  useEffect(() => {
    document.documentElement.dataset.theme = state.mode;
    document.documentElement.dataset.accent = state.accent;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage might be unavailable */
    }
  }, [state]);

  const value = useMemo(() => ({ ...state, dispatch }), [state]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// ---------- Hook ----------
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}

