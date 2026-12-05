import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));

function useRouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = 'Zcendreigh T. Desoloc';
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return pathname;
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
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </div>
      </main>
      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} Zcendreigh T. Desoloc</div>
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