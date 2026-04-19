import { mount } from 'svelte';
import LandingHeroOrb from './LandingHeroOrb.svelte';

const idleTarget = document.getElementById('landing-orb-idle');
if (idleTarget) {
  mount(LandingHeroOrb, {
    target: idleTarget,
    props: {
      size: 34,
      variant: 'idle',
    },
  });
}

const listeningTarget = document.getElementById('landing-orb-listening');
if (listeningTarget) {
  mount(LandingHeroOrb, {
    target: listeningTarget,
    props: {
      size: 28,
      variant: 'listening',
    },
  });
}

const rail = document.querySelector<HTMLElement>('[data-surface-rail]');
const prevButton = document.querySelector<HTMLButtonElement>('[data-rail-prev]');
const nextButton = document.querySelector<HTMLButtonElement>('[data-rail-next]');
const progressBar = document.querySelector<HTMLElement>('[data-rail-progress]');

if (rail) {
  const scrollAmount = () => {
    const firstCard = rail.querySelector<HTMLElement>('.rail-card');
    if (!firstCard) return rail.clientWidth * 0.82;
    const track = rail.querySelector<HTMLElement>('.rail-track');
    const gap = track ? Number.parseFloat(window.getComputedStyle(track).columnGap || window.getComputedStyle(track).gap || '0') : 0;
    return firstCard.getBoundingClientRect().width + gap;
  };

  const updateRailUi = () => {
    const maxScroll = Math.max(rail.scrollWidth - rail.clientWidth, 0);
    const progress = maxScroll === 0 ? 0 : rail.scrollLeft / maxScroll;
    const visibleRatio = maxScroll === 0 ? 1 : rail.clientWidth / rail.scrollWidth;
    const thumbWidth = Math.max(0.18, Math.min(visibleRatio, 0.42));

    if (prevButton) prevButton.disabled = rail.scrollLeft <= 4;
    if (nextButton) nextButton.disabled = rail.scrollLeft >= maxScroll - 4;

    if (progressBar) {
      progressBar.style.width = `${thumbWidth * 100}%`;
      progressBar.style.transform = `translateX(${progress * (100 / thumbWidth - 100)}%)`;
    }
  };

  prevButton?.addEventListener('click', () => {
    rail.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
  });

  nextButton?.addEventListener('click', () => {
    rail.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
  });

  rail.addEventListener(
    'wheel',
    (event) => {
      if (window.innerWidth < 900) return;
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const maxScroll = Math.max(rail.scrollWidth - rail.clientWidth, 0);
      if (maxScroll <= 0) return;
      const movingForward = event.deltaY > 0;
      const canScrollForward = movingForward && rail.scrollLeft < maxScroll - 2;
      const canScrollBackward = !movingForward && rail.scrollLeft > 2;
      if (!canScrollForward && !canScrollBackward) {
        return;
      }
      event.preventDefault();
      rail.scrollBy({ left: event.deltaY, behavior: 'auto' });
    },
    { passive: false },
  );

  rail.addEventListener('scroll', updateRailUi, { passive: true });
  window.addEventListener('resize', updateRailUi);
  updateRailUi();
}
