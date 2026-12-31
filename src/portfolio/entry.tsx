import { installHand } from './hand';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { FlightExperience } from './FlightExperience';
import { WorkProjects } from './WorkProjects';

const projects = document.getElementById('projects');
const flight = document.getElementById('flight-root');

if (projects && flight) {
  flushSync(() => {
    createRoot(projects).render(<WorkProjects />);
    createRoot(flight).render(<FlightExperience />);
  });
  document.dispatchEvent(new Event('portfolio:ready'));
  installHand();

  // These targets are mounted by React after the browser first reads the hash.
  if (/^#project[1-9]\d*$/.test(location.hash)) {
    const initialHash = location.hash;
    const target = document.getElementById(initialHash.slice(1));
    requestAnimationFrame(() => target?.scrollIntoView({ behavior: 'instant' }));
    const interaction = new AbortController();
    for (const event of ['pointerdown', 'wheel', 'keydown']) {
      window.addEventListener(event, () => interaction.abort(), { once: true, signal: interaction.signal });
    }
    void document.fonts.ready.then(() => {
      if (!interaction.signal.aborted && location.hash === initialHash) {
        target?.scrollIntoView({ behavior: 'instant' });
      }
      interaction.abort();
    });
  }
}
