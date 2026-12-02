import { useEffect } from 'react';
import { ResearchOpenSourceSection } from '../components/ResearchOpenSourceSection';
import { AboutAndClosing } from '../components/AboutAndClosing';
import './Pages.css';

export function ResearchPage() {
  useEffect(() => {
    document.title = 'Research & Open Source — AFTER HOURS | Y. Manas Vignesh Varma';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <main className="subpage-main" style={{ paddingTop: 'var(--nav-height)' }}>
        <ResearchOpenSourceSection compact={false} headingLevel="h1" />
      </main>
      <AboutAndClosing />
    </>
  );
}
