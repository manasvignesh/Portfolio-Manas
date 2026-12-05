import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate, Outlet, RouterProvider, useLocation } from 'react-router-dom';
import { LenisProvider } from './lib/useLenis';
import { LampProvider } from './lib/lampContext';
import { Navbar } from './components/Navbar';
import { CursorLight } from './components/CursorLight';
import { HomePage } from './pages/HomePage';

const WorkArchivePage = lazy(() =>
  import('./pages/WorkArchivePage').then((m) => ({ default: m.WorkArchivePage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const ExperimentsPage = lazy(() =>
  import('./pages/ExperimentsPage').then((m) => ({ default: m.ExperimentsPage }))
);
const ResearchPage = lazy(() =>
  import('./pages/ResearchPage').then((m) => ({ default: m.ResearchPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);

function RootLayout() {
  const location = useLocation();
  const isEmbedded =
    new URLSearchParams(location.search).get('embed') === '1' ||
    (typeof window !== 'undefined' && window.self !== window.top);

  return (
    <LampProvider>
      <LenisProvider>
        {!isEmbedded && (
          <>
            <a className="skip-link" href="#main-content">
              Skip to content
            </a>
            <div className="film-grain" aria-hidden="true" />
            <CursorLight />
            <Navbar />
          </>
        )}
        <div
          id="main-content"
          data-embed={isEmbedded ? 'true' : undefined}
          style={isEmbedded ? ({ '--nav-height': '0px' } as React.CSSProperties) : undefined}
        >
          <Suspense
            fallback={
              <div
                style={{
                  minHeight: '100vh',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--ivory-muted)',
                }}
              >
                Loading view…
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </div>
      </LenisProvider>
    </LampProvider>
  );
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/work', element: <WorkArchivePage /> },
      { path: '/work/:slug', element: <ProjectDetailPage /> },
      { path: '/experiments', element: <ExperimentsPage /> },
      { path: '/research', element: <ResearchPage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}

export default App;
