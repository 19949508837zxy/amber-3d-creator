import { Fragment, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';

interface AnimatedCharProps {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function AnimatedChar({ char, index, total, progress }: AnimatedCharProps) {
  const start = index / total;
  const end = Math.min(1, start + Math.max(0.035, 1.4 / total));
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible">{char}</span>
      <motion.span className="absolute inset-0" style={{ opacity }}>
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export default function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const total = text.length;
  const words = text.split(' ');
  let cursor = 0;

  return (
    <p ref={ref} aria-label={text} className={className}>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => {
          const start = cursor;
          cursor += word.length + 1;
          return (
            <Fragment key={`${word}-${wordIndex}`}>
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((char, charIndex) => (
                  <AnimatedChar
                    key={charIndex}
                    char={char}
                    index={start + charIndex}
                    total={total}
                    progress={scrollYProgress}
                  />
                ))}
              </span>
              {wordIndex < words.length - 1 ? ' ' : null}
            </Fragment>
          );
        })}
      </span>
    </p>
  );
}
