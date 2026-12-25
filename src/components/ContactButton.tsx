import { CONTACT_HREF } from '../data/content';

interface ContactButtonProps {
  className?: string;
  label?: string;
}

export default function ContactButton({
  className = '',
  label = 'Contact Me',
}: ContactButtonProps) {
  return (
    <a
      href={CONTACT_HREF}
      className={`contact-btn inline-flex items-center justify-center whitespace-nowrap rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white transition-[filter,transform] duration-300 hover:brightness-110 active:scale-[0.98] focus-visible:brightness-125 sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base ${className}`}
      style={{
        background:
          'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow:
          'inset 0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1',
        outline: '2px solid #ffffff',
        outlineOffset: '-3px',
      }}
    >
      {label}
    </a>
  );
}
