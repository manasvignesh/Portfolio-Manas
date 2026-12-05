import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from '../lib/useLenis';
import { Hero } from '../components/Hero';
import { StudioChapterBar } from '../components/StudioChapterBar';
import { BreakpointShowcase } from '../components/BreakpointShowcase';
import { PenFightShowcase } from '../components/PenFightShowcase';
import { WorkIndexSection } from '../components/WorkIndexSection';
import { StudioPulseSection } from '../components/StudioPulseSection';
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

      gsap.from('.chapter-bar__inner', {
        opacity: 0,
        y: 18,
        duration: 0.55,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#workspace',
          start: 'top 86%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const scrollToChapters = () => {
    scrollTo('#workspace', { immediate: reducedMotion });
  };

  return (
    <div ref={containerRef}>
      <main id="main-sections">
        <Hero onExploreWork={scrollToChapters} />
        <StudioChapterBar />
        <BreakpointShowcase />
        <PenFightShowcase />
        <WorkIndexSection />
        <StudioPulseSection />
        <AboutSection />
      </main>
      <FooterClosing />
    </div>
  );
}
