import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from '../lib/useLenis';
import { Hero } from '../components/Hero';
import { WorkspaceHub } from '../components/WorkspaceHub';
import { BreakpointShowcase } from '../components/BreakpointShowcase';
import { PenFightShowcase } from '../components/PenFightShowcase';
import { MoreWorkExhibition } from '../components/MoreWorkExhibition';
import { ExperimentsLabSection } from '../components/ExperimentsLabSection';
import { ResearchOpenSourceSection } from '../components/ResearchOpenSourceSection';
import { AboutSection, FooterClosing } from '../components/AboutAndClosing';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollTo, reducedMotion } = useLenis();

  useEffect(() => {
    document.title = 'AFTER HOURS — Y. Manas Vignesh Varma';

    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Continuous Screen 02 transition: Hero recedes smoothly past initial scroll threshold
      gsap.to('.hero-portrait-parallax', {
        y: 44,
        opacity: 0.22,
        scale: 0.96,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-screen',
          start: 'top+=60 top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(['.hero-copy-parallax', '.hero-title-layer'], {
        y: -32,
        opacity: 0.28,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-screen',
          start: 'top+=60 top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.from('.workspace-hub-head', {
        opacity: 0,
        y: 26,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#workspace',
          start: 'top 78%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const scrollToWorkspace = () => {
    scrollTo('#workspace', { immediate: reducedMotion });
  };

  return (
    <div ref={containerRef}>
      <main id="main-sections">
        <Hero onExploreWork={scrollToWorkspace} />
        <WorkspaceHub />
        <BreakpointShowcase />
        <PenFightShowcase />
        <MoreWorkExhibition />
        <ExperimentsLabSection compact />
        <ResearchOpenSourceSection compact />
        <AboutSection />
      </main>
      <FooterClosing />
    </div>
  );
}
