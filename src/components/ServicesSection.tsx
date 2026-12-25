import FadeIn from './FadeIn';
import { SERVICES } from '../data/content';

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-label="Services"
      className="relative w-full rounded-t-[40px] bg-white px-5 py-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn
        as="h2"
        y={40}
        className="mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
      >
        Services
      </FadeIn>

      <div className="mx-auto max-w-5xl border-t border-[#0C0C0C]/15">
        {SERVICES.map((service, index) => (
          <FadeIn key={service.number} delay={index * 0.1} y={30}>
            <article className="group flex items-start gap-5 border-b border-[#0C0C0C]/15 py-8 sm:gap-8 sm:py-10 md:gap-14 md:py-12">
              <span className="w-[1.34em] shrink-0 text-[clamp(3rem,10vw,140px)] font-black leading-[0.8] tracking-tight text-[#0C0C0C] transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                {service.number}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-2 pt-0.5 sm:gap-3 sm:pt-1 md:gap-4 md:pt-2">
                <h3 className="text-[clamp(1rem,2.2vw,2.1rem)] font-medium uppercase leading-tight tracking-tight">
                  {service.name}
                </h3>
                <p className="max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] font-light leading-relaxed opacity-60">
                  {service.description}
                </p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
