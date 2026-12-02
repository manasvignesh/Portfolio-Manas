import { useEffect } from 'react';
import { ExperimentsLabSection } from '../components/ExperimentsLabSection';
import { AboutAndClosing } from '../components/AboutAndClosing';
import './Pages.css';

export function ExperimentsPage() {
  useEffect(() => {
    document.title = 'Experiments Lab — AFTER HOURS | Y. Manas Vignesh Varma';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <main className="subpage-main" style={{ paddingTop: 'var(--nav-height)' }}>
        <ExperimentsLabSection compact={false} headingLevel="h1" />
      </main>
      <AboutAndClosing />
    </>
  );
}
