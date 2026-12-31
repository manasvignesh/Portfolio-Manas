import './hand.css';

export function installHand() {
  const motion = matchMedia('(any-pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)');
  const dialog = document.querySelector('dialog');
  const hand = document.createElement('div');
  hand.className = 'reaching-hand';
  hand.setAttribute('aria-hidden', 'true');
  const cutout = new Image(56, 51);
  cutout.alt = '';
  cutout.src = '/reaching-hand.png';
  hand.append(cutout);
  document.body.append(hand);

  let card: HTMLElement | null = null;
  let frame = 0, x = 0, y = 0, left = 0, top = 0, time = 0, bank = 0;
  let active = false;
  const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

  function release() {
    card?.classList.remove('hand-grip');
    card = null;
  }

  function hide() {
    active = false;
    hand.classList.remove('visible', 'gripping');
    release();
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function follow(now: number) {
    frame = 0;
    if (!active) return;
    const elapsed = Math.min(now - time, 36);
    time = now;
    const target = document.elementFromPoint(x, y);
    if (!target || target.closest('header, footer, dialog, #about')) {
      hide();
      return;
    }
    const photo = target.closest('.project-photo') as HTMLElement | null;
    if (!photo && !target.closest('.descend')) {
      hide();
      return;
    }
    const bounds = photo?.getBoundingClientRect();
    const atEdge = bounds && y > bounds.top + bounds.height * .68 && x > bounds.right - (card === photo ? 84 : 76);
    if (card !== (atEdge ? photo : null)) {
      release();
      card = atEdge ? photo : null;
      card?.classList.add('hand-grip');
    }
    const direction = x > innerWidth - 72 ? -1 : 1;
    const aimX = card && bounds ? bounds.right - 36 : x + direction * 14;
    const aimY = card && bounds ? bounds.bottom - 23 : y + 13;
    const easing = 1 - Math.exp(-elapsed / 48);
    const drift = aimX - left;
    left += drift * easing;
    top += (aimY - top) * easing;
    const tilt = card ? -12 : clamp(drift * .85, -22, 22);
    bank += (tilt - bank) * easing;
    hand.classList.toggle('gripping', !!card);
    hand.style.transform = 'translate3d(' + left + 'px,' + top + 'px,0) scaleX(' + direction + ') rotate(' + bank + 'deg)';
    if (Math.abs(aimX - left) + Math.abs(aimY - top) > .2 || Math.abs(tilt - bank) > .25) {
      frame = requestAnimationFrame(follow);
    }
  }

  function wake() {
    if (active && !frame) {
      time = performance.now() - 16;
      frame = requestAnimationFrame(follow);
    }
  }

  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !motion.matches || dialog?.open ||
        !document.body.classList.contains('has-flight') ||
        !(event.target instanceof Element && event.target.closest('.project-photo, .descend')) ||
        event.clientX >= document.documentElement.clientWidth) {
      hide();
      return;
    }
    x = event.clientX;
    y = event.clientY;
    if (!active) {
      left = x + 14;
      top = y + 22;
      bank = 0;
      active = true;
      hand.classList.add('visible');
    }
    wake();
  }, { passive: true });
  window.addEventListener('pointerdown', event => {
    if (!active || event.pointerType !== 'mouse') return;
    cutout.getAnimations().forEach(animation => animation.cancel());
    cutout.animate([
      { transform: 'translate(0, 0)' },
      { transform: 'translate(-4px, -6px) scale(.94)' },
      { transform: 'translate(0, 0)' },
    ], { duration: 230, easing: 'ease-out' });
  });
  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('blur', hide);
  document.documentElement.addEventListener('pointerleave', hide);
  document.addEventListener('visibilitychange', hide);
  document.addEventListener('keydown', hide);
  document.addEventListener('portfolio:preview', hide);
  motion.addEventListener('change', hide);
  document.querySelector('#sound')?.addEventListener('click', hide);
}
