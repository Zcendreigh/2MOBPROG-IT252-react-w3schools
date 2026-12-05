import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Projects = lazy(() => import('./pages/Projects.jsx'));

const TITLES = {
  '/': 'Home',
  '/projects': 'Projects',
};

function useRouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = `${TITLES[pathname] ?? 'Not found'} · My Portfolio`;
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return pathname;
}

function NotFound() {
  return (
    <div className="container">
      <h1>404</h1>
      <p>That page doesn't exist.</p>
    </div>
  );
}

function Shell() {
  const pathname = useRouteEffects();

  return (
    <>
      <Header />
      <main>
        <div key={pathname} className="page-enter">
          <Suspense fallback={<div className="loading">Loading…</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </div>
      </main>
      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} My Portfolio · Built with React</div>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Shell />
    </BrowserRouter>
  );
}