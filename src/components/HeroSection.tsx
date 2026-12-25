import { Sparkles } from 'lucide-react';
import ContactButton from './ContactButton';
import FadeIn from './FadeIn';
import LivingPortrait from './LivingPortrait';
import Magnet from './Magnet';
import { NAV_LINKS } from '../data/content';

export default function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex h-screen min-h-[620px] w-full flex-col overflow-x-clip bg-[#0C0C0C]"
    >
      {/* Ambient depth behind the character */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[54%] h-[64vh] w-[64vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(118,33,176,0.16)_0%,rgba(42,26,67,0.1)_40%,rgba(12,12,12,0)_72%)] blur-2xl" />
        <div className="absolute right-[8%] top-[16%] h-44 w-44 rounded-full bg-[#2657FF]/[0.06] blur-[100px]" />
        <div className="absolute bottom-[12%] left-[10%] h-36 w-36 rounded-full bg-[#B600A8]/[0.05] blur-[90px]" />
      </div>

      <FadeIn as="header" delay={0} y={-20} className="relative z-30 w-full">
        <nav
          aria-label="Primary"
          className="flex w-full items-center justify-between px-6 pt-6 md:px-10 md:pt-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BBCCD7] md:text-lg lg:text-[1.4rem]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </FadeIn>

      <div className="relative z-0 mt-6 w-full overflow-hidden sm:mt-4 md:-mt-5">
        <FadeIn
          as="h1"
          delay={0.15}
          y={40}
          className="hero-heading w-full whitespace-nowrap text-center text-[14vw] font-black uppercase leading-none tracking-tight sm:text-[15vw] md:text-[15.5vw] lg:text-[15.5vw]"
        >
          Hi, i&apos;m amber
        </FadeIn>
      </div>

      {/* Interaction hint: compact in-flow on small screens, floating on desktop */}
      <div className="hero-hint-mobile relative z-20 mt-4 flex justify-center lg:hidden">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/15 bg-[#14141A]/70 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#D7E2EA]/65 backdrop-blur-md">
          <Sparkles size={11} aria-hidden="true" />
          Tap her face or hair · Drag to stretch
        </span>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 hidden -translate-x-1/2 lg:flex">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/15 bg-[#14141A]/70 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#D7E2EA]/60 backdrop-blur-md">
          <Sparkles size={11} aria-hidden="true" />
          Move to wake her · Hover her face · Tap her hair · Drag to stretch
        </span>
      </div>

      <div className="hero-portrait-wrap">
        <FadeIn delay={0.6} y={30}>
          <LivingPortrait />
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex w-full items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn
          delay={0.35}
          y={20}
          className="max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
        >
          <p
            className="font-light uppercase leading-snug tracking-wide text-[#D7E2EA]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a 3d creator driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20} className="shrink-0">
          <Magnet padding={70} strength={4}>
            <ContactButton />
          </Magnet>
        </FadeIn>
      </div>
    </section>
  );
}
