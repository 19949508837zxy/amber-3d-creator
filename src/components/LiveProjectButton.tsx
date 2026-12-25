import { ArrowUpRight } from 'lucide-react';

interface LiveProjectButtonProps {
  onClick?: () => void;
  projectTitle?: string;
}

export default function LiveProjectButton({
  onClick,
  projectTitle,
}: LiveProjectButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={
        projectTitle ? `Open ${projectTitle} project gallery` : 'Open project gallery'
      }
      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-300 hover:bg-[#D7E2EA]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA] sm:px-10 sm:py-3.5 sm:text-base"
    >
      Live Project
      <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
    </button>
  );
}
