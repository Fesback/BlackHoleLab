import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useObservatoryScrollAnimations(
  rootRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // 1. Hero Entrance (immediate editorial choreography)
      const heroTl = gsap.timeline({
        defaults: { ease: 'power3.out', clearProps: 'transform,opacity,clipPath' },
      });

      heroTl
        .from('[data-anim="hero-kicker"]', {
          opacity: 0.4,
          scale: 0.985,
          duration: 0.45,
        })
        .from(
          '[data-anim="hero-word"]',
          {
            y: 14,
            opacity: 0,
            duration: 0.65,
            stagger: 0.06,
          },
          '-=0.25'
        )
        .from(
          '[data-anim="hero-meta"]',
          {
            opacity: 0,
            y: 10,
            duration: 0.55,
            stagger: 0.08,
          },
          '-=0.35'
        )
        .from(
          '[data-anim="hero-metric"]',
          {
            opacity: 0,
            x: -10,
            duration: 0.5,
            stagger: 0.07,
          },
          '-=0.25'
        );

      // 2. Section Headers (subtle bottom-edge mask + rise)
      gsap.utils.toArray<HTMLElement>('[data-anim="section-header"]').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 16,
          clipPath: 'inset(0 0 18% 0)',
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity,clipPath',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 3. Plates: Soft Vertical Curtain Mask Reveal + Scrubbed Parallax
      gsap.utils.toArray<HTMLElement>('[data-anim="plate-mask"]').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          clipPath: 'inset(8% 0 0% 0)',
          duration: 0.85,
          ease: 'power2.out',
          clearProps: 'opacity,clipPath',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-anim="plate-parallax"]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -3.5 },
          {
            yPercent: 3.5,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });

      // 4. Responsive Choreography via gsap.matchMedia (Desktop asymmetric vs Mobile calm vertical)
      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          isMobile: '(max-width: 1023px)',
        },
        (context) => {
          const isDesktop = Boolean(context.conditions?.isDesktop);

          // Observatory Console + Canvas opposing reveal
          const obsControls = root.querySelector('[data-anim="obs-controls"]');
          if (obsControls) {
            gsap.from(obsControls, {
              opacity: 0,
              x: isDesktop ? -18 : 0,
              y: isDesktop ? 0 : 14,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: obsControls,
                start: 'top 86%',
                once: true,
              },
            });
          }

          const obsCanvas = root.querySelector('[data-anim="obs-canvas"]');
          if (obsCanvas) {
            gsap.from(obsCanvas, {
              opacity: 0,
              x: isDesktop ? 18 : 0,
              y: isDesktop ? 0 : 12,
              duration: 0.75,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: obsCanvas,
                start: 'top 86%',
                once: true,
              },
            });
          }

          // Spectral Charts sequential reveal
          const charts = gsap.utils.toArray<HTMLElement>('[data-anim="chart-card"]');
          if (charts.length > 0) {
            gsap.from(charts, {
              opacity: 0,
              y: 16,
              duration: 0.65,
              stagger: 0.14,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: charts[0],
                start: 'top 88%',
                once: true,
              },
            });
          }

          // Equations: prose from left, equations alternating horizontally
          const eqProse = root.querySelector('[data-anim="eq-prose"]');
          if (eqProse) {
            gsap.from(eqProse, {
              opacity: 0,
              x: isDesktop ? -14 : 0,
              y: isDesktop ? 0 : 12,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: eqProse,
                start: 'top 86%',
                once: true,
              },
            });
          }

          const eqItems = gsap.utils.toArray<HTMLElement>('[data-anim="eq-item"]');
          if (eqItems.length > 0) {
            gsap.from(eqItems, {
              opacity: 0,
              x: isDesktop ? (idx: number) => (idx % 2 === 0 ? 16 : -12) : 0,
              y: isDesktop ? 0 : 12,
              duration: 0.65,
              stagger: 0.14,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: eqItems[0],
                start: 'top 86%',
                once: true,
              },
            });
          }

          // Catalog: Dossier settle
          const catDossier = root.querySelector('[data-anim="cat-dossier"]');
          if (catDossier) {
            gsap.from(catDossier, {
              opacity: 0,
              x: isDesktop ? 14 : 0,
              y: isDesktop ? 0 : 14,
              duration: 0.65,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: catDossier,
                start: 'top 88%',
                once: true,
              },
            });
          }

          // Download section: panel + sequential milestones
          const dlPanel = root.querySelector('[data-anim="dl-panel"]');
          if (dlPanel) {
            gsap.from(dlPanel, {
              opacity: 0,
              y: 16,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: dlPanel,
                start: 'top 88%',
                once: true,
              },
            });
          }

          const dlMilestones = gsap.utils.toArray<HTMLElement>(
            '[data-anim="dl-milestone"]'
          );
          if (dlMilestones.length > 0) {
            gsap.from(dlMilestones, {
              opacity: 0,
              x: isDesktop ? 14 : 0,
              y: isDesktop ? 0 : 10,
              duration: 0.55,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: dlMilestones[0],
                start: 'top 88%',
                once: true,
              },
            });
          }
        }
      );
    }, root);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
      ctx.revert();
    };
  }, [rootRef]);
}
