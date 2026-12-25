import AnimatedText from './AnimatedText';
import ContactButton from './ContactButton';
import FadeIn from './FadeIn';
import Magnet from './Magnet';
import { ABOUT_TEXT } from '../data/content';

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Amber"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
    >
      {/* Four floating 3D objects in the corners */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute left-[1%] top-[4%] z-0 w-[120px] select-none sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]"
      >
        <img
          src="./media/moon.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="h-auto w-full object-contain"
        />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[8%] left-[3%] z-0 w-[100px] select-none sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]"
      >
        <img
          src="./media/p59.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="h-auto w-full object-contain"
        />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute right-[1%] top-[4%] z-0 w-[120px] select-none sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]"
      >
        <img
          src="./media/lego.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="h-auto w-full object-contain"
        />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[8%] right-[3%] z-0 w-[130px] select-none sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]"
      >
        <img
          src="./media/group134.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="h-auto w-full object-contain"
        />
      </FadeIn>

      <div className="relative z-10 flex w-full flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex w-full flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn
            as="h2"
            delay={0}
            y={40}
            className="hero-heading text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight"
          >
            About me
          </FadeIn>

          <div className="w-full max-w-[560px]">
            <AnimatedText
              text={ABOUT_TEXT}
              className="text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-[#D7E2EA]"
            />
          </div>
        </div>

        <FadeIn delay={0.1} y={20}>
          <Magnet padding={90} strength={4}>
            <ContactButton />
          </Magnet>
        </FadeIn>
      </div>
    </section>
  );
}
