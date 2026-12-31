import Lenis from 'lenis';
import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

declare const gsap: typeof import('gsap').gsap;
declare const ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
const find = (selector: string) => document.querySelector<HTMLElement>(selector)!;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ramp(x: number, a: number, b: number) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function HeroGrid() {
  return createPortal(Array.from({ length: 13 }, (_, index) => {
    const i = index - 6;
    const x = 600 + i * 110;
    const y = 400 + i * 122;
    return <path key={i} d={`M${x} 0 Q${x + i * 36} 400 ${x} 800 M0 ${y} Q600 ${y - i * 54} 1200 ${y}`} />;
  }), document.getElementById('vault')!);
}

// Both sheets use the same torn edge so they fit together when scrubbing backwards.
const fibers = Array.from({ length: 193 }, (_, i) =>
  Math.sin(i * 1.73) * 2 + Math.sin(i * .36) * 4 + Math.sin(i * 8.49) * 2.4 + Math.sin(i * .135) * 4);

function PaperTitle() {
  return createPortal(
    <h2 id="work-title" aria-label="Selected work">
      <span className="paper left-sheet" aria-hidden="true"><span>Selected</span></span>
      <span className="paper right-sheet" aria-hidden="true"><em>work</em></span>
    </h2>, find('.chapter'),
  );
}

export function FlightExperience() {
  const preference = useRef(matchMedia('(prefers-reduced-motion: reduce)'));
  const [moving, setMoving] = useState(!preference.current.matches);
  const pilot = useRef<HTMLDivElement>(null);

  const anchor = useRef<{ element: HTMLElement; fraction: number } | null>(null);

  useLayoutEffect(() => {
    const clock = find('.identity time');
    const format = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit',
    });
    const tick = () => { clock.textContent = format.format(new Date()) + ' IST'; };
    tick();
    const timer = setInterval(tick, 1000);
    const button = find('#sound');
    const media = preference.current;
    function change(enabled: boolean) {
      const sections = [...document.querySelectorAll<HTMLElement>('#top .intro,.opening-project,#projects > .project-scene,#skills,#about,#contact')];
      const element = sections.find(item => item.getBoundingClientRect().bottom > 0);
      if (element) anchor.current = { element, fraction: -element.getBoundingClientRect().top / element.offsetHeight };
      setMoving(enabled);
    }
    const toggle = () => change(!document.body.classList.contains('has-flight'));
    const update = () => change(!media.matches);
    button.addEventListener('click', toggle);
    media.addEventListener('change', update);
    return () => {
      clearInterval(timer);
      button.removeEventListener('click', toggle);
      media.removeEventListener('change', update);
    };
  }, []);

  useLayoutEffect(() => {
    const button = find('#sound');
    const fly = find('#fly');
    const flight = pilot.current;

    document.body.classList.toggle('has-flight', moving);
    button.setAttribute('aria-pressed', String(moving));
    button.querySelector('span')!.textContent = moving ? 'Float on' : 'Float off';
    fly.hidden = !moving;
    fly.tabIndex = moving ? 0 : -1;
    if (anchor.current) {
      const { element, fraction } = anchor.current;
      scrollTo({ top: scrollY + element.getBoundingClientRect().top + element.offsetHeight * fraction, behavior: 'instant' });
      anchor.current = null;
    }
    if (!flight) {
      ScrollTrigger.refresh();
      return;
    }

    const scroll = new Lenis({
      autoRaf: true,
      anchors: { lerp: .085 },
      wheelMultiplier: .42,
      lerp: .075,
      syncTouch: true,
      touchMultiplier: .72,
      touchInertiaExponent: 1.28,
      prevent: node => node.closest?.('dialog, #fly') != null,
      virtualScroll: ({ event }) => !document.querySelector('dialog[open]') &&
        !('touches' in event && event.touches.length > 1),
    });
    scroll.on('scroll', ScrollTrigger.update);
    const pause = () => scroll.stop();
    const resume = () => scroll.start();
    document.addEventListener('portfolio:preview', pause);
    document.addEventListener('portfolio:close', resume);

    const stage = find('.stage');
    const skills = find('#skills');
    const about = find('#about');
    const title = find('#work-title');
    const work = find('#work');
    const first = find('#breakpoint');
    const sheets = [...title.querySelectorAll<HTMLElement>('.paper')];
    const top = (node: HTMLElement) => node.getBoundingClientRect().top + scrollY;
    const measure = () => {
      const h = stage.clientHeight;
      const w = document.documentElement.clientWidth;
      const compact = w <= 760;
      return {
        h, w, compact, home: flight.offsetWidth, chapter: top(work),
        release: top(find('.opening-project')) + find('.opening-project').offsetHeight - first.offsetHeight,
        skill: top(skills), exit: top(skills) + skills.offsetHeight - h,
        portrait: top(about), bottom: document.documentElement.scrollHeight - innerHeight,
      };
    };
    let layout = measure();
    let lean = 0;
    const paint = () => {
      const { h, w, compact, home, chapter, release, skill, exit, portrait, bottom } = layout;
      const y = Math.max(0, scrollY);
      const arrival = ramp(y, 0, chapter * .89);
      const rip = ramp(y, chapter, release);
      const active = y > chapter * .24 && y < release;
      first.inert = rip < .73;
      const titleWidth = Math.min(w * (compact ? .48 : .255), h * .41);
      const chapterY = compact ? .4 : .76 - .73 * titleWidth / h;
      title.style.visibility = active ? 'visible' : 'hidden';
      if (active) {
        const enter = ramp(y, chapter * .24, chapter * .88);
        title.style.transform = `translateY(${(1 - enter) * 102}%)`;
        // The rip spreads from the shoe to both ends before the paper pulls away.
        const seam = fibers.map((roughness, i) => {
          const row = i / (fibers.length - 1);
          const distance = Math.abs(row - (chapterY + .73 * titleWidth / h)) * .48;
          const reach = ramp(rip, distance, distance + .25);
          const opening = reach * rip * w * .63;
          const atShoe = 1 - ramp(distance, 0, .05);
          return { row, opening, offset: roughness * reach - titleWidth * .21 * atShoe * (1 - rip) };
        });
        sheets.forEach((sheet, index) => {
          const side = index ? 1 : -1;
          const edge = seam.map(({row, opening, offset}) =>
            `${w / 2 + offset + side * (opening - 1)}px ${row * 100}%`).join(',');
          const outside = index ? '100%' : '0%';
          sheet.style.clipPath = `polygon(${outside} 0,${edge},${outside} 100%)`;
          sheet.style.setProperty('--peel', String(side * rip));
          sheet.style.setProperty('--lip', (side * Math.min(1, rip * 5) * Math.min(21, w * .03)) + 'px');
        });
      }
      const gallery = ramp(y, skill - .85 * h, skill) - ramp(y, exit, portrait);
      const finish = ramp(y, Math.max(portrait, bottom - h), bottom);
      // Let the print take over before the portrait is in view.
      const landing = ramp(y, exit + h * .04, exit + h * .37);
      const returnToFlight = ramp(finish, .58, .94);
      const inPrint = landing - returnToFlight;
      flight.style.opacity = String(1 - inPrint);
      const wave = Math.sin((y - release) / h * 3.5);
      const workWidth = compact ? Math.min(w * .34, h * .148) : Math.min(w * .2, h * .395);
      const impact = Math.sin(rip * Math.PI);
      let size = mix(home, titleWidth, arrival);
      size = mix(size, workWidth, rip);
      size = mix(size, Math.min(w * (compact ? .53 : .36), h * .45), gallery);
      let center = mix(compact ? .52 : .48, chapterY, arrival) - .065 * Math.sin(arrival * Math.PI);
      center = mix(center, compact ? .202 : .5 + .055 * wave, rip) + impact * .066;
      center = mix(center, .49 + .04 * Math.sin((y - skill) / h * 6), gallery);
      center = mix(center, .193, finish);
      size = mix(size, Math.min(w * .28, h * .155), finish);
      size *= 1 - .52 * inPrint;
      const angle = -12 * Math.sin(arrival * Math.PI) + impact * 24 + rip * (wave * 8 + lean * gallery);
      flight.style.transform = `translate3d(${mix(compact ? 0 : -w * .01, 0, arrival)}px, ${center * h}px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${size / home})`;
      document.body.style.setProperty('--veil', String(compact ? rip * (1 - gallery) * (1 - landing) : 0));
    };
    const onLean = (event: Event) => {
      lean = (event as CustomEvent<number>).detail;
      paint();
    };
    fly.addEventListener('flightpose', onLean);
    const context = gsap.context(() => {
      gsap.to('.satellite', { rotation: 360, repeat: -1, ease: 'none', duration: 10 });
      gsap.fromTo('.flight-pilot img', { yPercent: -2, rotation: -4 },
        { yPercent: 3, rotation: 4, repeat: -1, yoyo: true, ease: 'sine.inOut', duration: 3.2 });
      gsap.to('.intro', {
        '--departure': 1, ease: 'power1.inOut',
        scrollTrigger: { trigger: '.intro', start: 'top top', end: 'bottom 38%', scrub: true },
      });
      const scenes = [...work.querySelectorAll<HTMLElement>('.project-scene')];
      scenes.slice(1).forEach((scene, i) => {
        const direction = i % 2 ? -1 : 1;
        const corner = scene.querySelector('.page-turn')!;
        const turn = gsap.timeline({
          scrollTrigger: { trigger: scene, start: 'top bottom', end: 'top top', scrub: true },
        });
        turn.to(scenes[i].querySelector('.project-photo'), {
          rotation: direction * 4, yPercent: 6, scale: .94, ease: 'power1.in', duration: .58,
        }, 0)
          .fromTo(corner, { scale: 1 }, {
            scale: 0, ease: 'power2.inOut', duration: .88,
          }, .1)
          .from(scene.querySelector('.visual'), {
            rotateX: -25, rotation: -direction * 4, yPercent: 10, transformOrigin: '50% 0%',
            ease: 'power2.out', duration: .57,
          }, .32)
          .from(scene.querySelectorAll('.project-copy > *'), {
            y: 28, opacity: 0, duration: .32, stagger: .05, ease: 'power1.out',
          }, .38);
        turn.set(corner, { visibility: 'hidden' }, 1);
      });
      gsap.from('#about .print img', {
        opacity: 0, ease: 'power1.inOut',
        scrollTrigger: { trigger: about, start: 'top 62%', end: 'top 17%', scrub: true },
      });
      gsap.from('#about .print', {
        y: 38, rotation: 10, ease: 'power2.out',
        scrollTrigger: { trigger: about, start: 'top 80%', end: 'top 8%', scrub: true },
      });
      gsap.fromTo('#about .print', { '--tape': 0 }, {
        '--tape': 1, ease: 'none',
        scrollTrigger: { trigger: about, start: 'top 36%', end: 'top 10%', scrub: true },
      });
      gsap.from('#breakpoint .phones img', {
        xPercent: i => (1 - i) * 110, rotation: i => (i - 1) * 12, ease: 'power2.out',
        scrollTrigger: { trigger: work, start: 'top top', end: () => '+=' + (layout.release - layout.chapter), scrub: true },
      });
      ScrollTrigger.create({ start: 0, end: 'max', onUpdate: paint, onRefresh: () => { layout = measure(); paint(); } });
    });
    const resize = new ResizeObserver(() => { layout = measure(); paint(); });
    [stage, first, skills, about, find('#contact')].forEach(section => resize.observe(section));
    ScrollTrigger.refresh();
    paint();
    return () => {
      document.body.style.removeProperty('--veil');
      first.inert = false;
      title.removeAttribute('style');
      sheets.forEach(sheet => sheet.removeAttribute('style'));
      document.removeEventListener('portfolio:preview', pause);
      document.removeEventListener('portfolio:close', resume);
      scroll.destroy();
      resize.disconnect();
      fly.removeEventListener('flightpose', onLean);
      context.revert();
    };
  }, [moving]);

  return (
    <>
      <HeroGrid />
      <PaperTitle />
      {moving ? (
        <div ref={pilot} className="flight-pilot" aria-hidden="true">
          <img src="/falling.png" alt="" draggable={false} />
        </div>
      ) : createPortal(<img src="/falling.png" alt="Manas in free fall" draggable={false} />, find('.pilot'))}
    </>
  );
}
