import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** One GSAP context owns every scroll effect and reverts it on media change. */
export function animateShowcase(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger);
  const hero = root.querySelector<HTMLElement>('.at-hero')!;
  hero.classList.add('is-animated');
  const context = gsap.context(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top 110px',
        end: 'bottom bottom',
        scrub: 0.6,
      },
    });
    timeline
      .fromTo(
        '.employee-satellite',
        {
          x: (_, element) =>
            parseFloat(
              window.getComputedStyle(element).getPropertyValue('--node-x'),
            ),
          y: (_, element) =>
            parseFloat(
              window.getComputedStyle(element).getPropertyValue('--node-y'),
            ),
          opacity: 0,
          scale: 0.35,
          transformOrigin: 'center',
        },
        { x: 0, y: 0, opacity: 1, scale: 1, stagger: 0.05, duration: 0.6 },
        0.2,
      )
      .fromTo(
        '.network-edges',
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        0.3,
      )
      .to('.core-one', { opacity: 0, duration: 0.15 }, 0.2)
      .fromTo('.core-team', { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.45)
      .fromTo(
        '.network-orbits',
        { scale: 0.8, transformOrigin: 'center' },
        { scale: 1, duration: 0.8 },
        0,
      );
  }, root);
  const scenes: Record<string, () => void> = {
    employees: () => {
      root.querySelectorAll('[data-employee]').forEach((row) =>
        gsap.from(row, {
          x: 30,
          scrollTrigger: {
            trigger: row,
            start: 'top 85%',
            end: 'top 50%',
            scrub: true,
          },
        }),
      );
    },
    skills: () => {
      gsap.from('.skill-tree-connector', {
        scaleY: 0.2,
        transformOrigin: 'top',
        scrollTrigger: {
          trigger: '.employee-skill-tree',
          start: 'top 75%',
          end: 'top 40%',
          scrub: true,
        },
      });
    },
    teamwork: () => {
      gsap.to('.task-packet', {
        x: () => root.querySelector<HTMLElement>('.flow-track')!.clientWidth,
        xPercent: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: '#teamwork',
          invalidateOnRefresh: true,
          start: 'top 40%',
          end: 'bottom 65%',
          scrub: 0.5,
        },
      });
      gsap.from('.flow-return', {
        y: 15,
        scrollTrigger: {
          trigger: '.flow-employees',
          start: 'top 50%',
          end: 'bottom 40%',
          scrub: true,
        },
      });
    },
    efficiency: () => {
      gsap.to('.traditional-chain', {
        scale: 0.92,
        transformOrigin: 'left',
        scrollTrigger: {
          trigger: '.efficiency-compression',
          start: 'top 65%',
          end: 'bottom 65%',
          scrub: true,
        },
      });
      gsap.from('.compressed-chain', {
        y: 25,
        scrollTrigger: {
          trigger: '.efficiency-compression',
          start: 'top 65%',
          end: 'bottom 65%',
          scrub: true,
        },
      });
    },
    case: () => {
      gsap.from('.case-answer', {
        y: 35,
        scrollTrigger: {
          trigger: '.case-answer',
          start: 'top 85%',
          end: 'top 55%',
          scrub: true,
        },
      });
      root.querySelectorAll('.project-timeline li').forEach((step, i) =>
        gsap.from(step, {
          y: 25,
          scrollTrigger: {
            trigger: '.project-timeline',
            start: `top ${80 - i * 10}%`,
            end: `top ${55 - i * 10}%`,
            scrub: true,
          },
        }),
      );
    },
    architecture: () => {
      root.querySelectorAll<HTMLElement>('[data-arch-stage]').forEach((stage) =>
        gsap.from(stage, {
          y: 16,
          scrollTrigger: {
            trigger: stage,
            start: 'top 88%',
            end: 'top 68%',
            scrub: true,
          },
        }),
      );
      root.querySelectorAll('.arch-branches').forEach((branch) =>
        gsap.from(branch, {
          scaleY: 0.2,
          opacity: 0,
          transformOrigin: 'top',
          scrollTrigger: {
            trigger: branch,
            start: 'top 88%',
            end: 'top 68%',
            scrub: true,
          },
        }),
      );
    },
    result: () => {
      root.querySelectorAll('.product-equation strong').forEach((word) =>
        gsap.from(word, {
          y: 12,
          scrollTrigger: {
            trigger: word,
            start: 'top 85%',
            end: 'top 55%',
            scrub: true,
          },
        }),
      );
    },
    evolution: () => {
      root.querySelectorAll('.version-history > div span').forEach((word) =>
        gsap.from(word, {
          y: 12,
          scrollTrigger: {
            trigger: word,
            start: 'top 85%',
            end: 'top 55%',
            scrub: true,
          },
        }),
      );
    },
    start: () => {
      root.querySelectorAll('.ending-line').forEach((word) =>
        gsap.from(word, {
          y: 12,
          scrollTrigger: {
            trigger: word,
            start: 'top 85%',
            end: 'top 55%',
            scrub: true,
          },
        }),
      );
    },
  };
  const upcoming = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const setup = scenes[entry.target.id];
        if (setup) context.add(setup);
        upcoming.unobserve(entry.target);
      }
    },
    { rootMargin: '250px 0px' },
  );
  Object.keys(scenes).forEach((id) => {
    const scene = root.querySelector(`#${id}`);
    if (scene) upcoming.observe(scene);
  });
  // A first interaction may be a smooth chapter jump; let it finish before
  // refreshing measurements so initialization does not cancel navigation.
  ScrollTrigger.refresh(true);
  return {
    refresh: () => ScrollTrigger.refresh(true),
    dispose: () => {
      upcoming.disconnect();
      context.revert();
      hero.classList.remove('is-animated');
    },
  };
}
