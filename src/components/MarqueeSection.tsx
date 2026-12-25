import { useLayoutEffect, useRef } from 'react';
import { MARQUEE_MOTIONS } from '../data/content';

const ROW_ONE = MARQUEE_MOTIONS.slice(0, 11);
const ROW_TWO = MARQUEE_MOTIONS.slice(11);

const ROW_ONE_TRIPLED = [...ROW_ONE, ...ROW_ONE, ...ROW_ONE];
const ROW_TWO_TRIPLED = [...ROW_TWO, ...ROW_TWO, ...ROW_TWO];

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const rowOne = rowOneRef.current;
    const rowTwo = rowTwoRef.current;
    if (!section || !rowOne || !rowTwo) return;

    let raf = 0;
    let cancelled = false;
    let sectionTop = 0;

    const measure = () => {
      sectionTop = section.getBoundingClientRect().top + window.scrollY;
    };

    const update = () => {
      raf = 0;
      if (cancelled) return;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      rowOne.style.transform = `translate3d(${offset - 200}px, 0, 0)`;
      rowTwo.style.transform = `translate3d(${-(offset - 200)}px, 0, 0)`;
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      schedule();
    };

    measure();
    update();

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);

    // Web fonts can shift the section start after first paint.
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (cancelled) return;
        measure();
        schedule();
      });
    }

    return () => {
      cancelled = true;
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Motion studies"
      className="relative w-full overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        <div
          ref={rowOneRef}
          className="flex w-max gap-3"
          style={{ willChange: 'transform' }}
        >
          {ROW_ONE_TRIPLED.map((src, index) => {
            const isClone = index >= ROW_ONE.length;
            return (
              <img
                key={`row-one-${index}`}
                src={src}
                alt={isClone ? '' : `Amber motion study ${index + 1}`}
                aria-hidden={isClone ? true : undefined}
                width={420}
                height={270}
                loading="lazy"
                decoding="async"
                draggable={false}
                onLoad={(event) => event.currentTarget.classList.add('is-loaded')}
                className="marquee-tile h-[270px] w-[420px] shrink-0 select-none rounded-2xl object-cover"
              />
            );
          })}
        </div>

        <div
          ref={rowTwoRef}
          className="flex w-max gap-3"
          style={{ willChange: 'transform' }}
        >
          {ROW_TWO_TRIPLED.map((src, index) => {
            const isClone = index >= ROW_TWO.length;
            return (
              <img
                key={`row-two-${index}`}
                src={src}
                alt={isClone ? '' : `Amber motion study ${index + 12}`}
                aria-hidden={isClone ? true : undefined}
                width={420}
                height={270}
                loading="lazy"
                decoding="async"
                draggable={false}
                onLoad={(event) => event.currentTarget.classList.add('is-loaded')}
                className="marquee-tile h-[270px] w-[420px] shrink-0 select-none rounded-2xl object-cover"
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
