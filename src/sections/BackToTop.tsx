import { useScrollPosition } from '../hooks/useScrollAnimation';

export default function BackToTop() {
  const scrollY = useScrollPosition();

  if (scrollY < 500) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-8 right-8 z-40 w-12 h-12 bg-primary text-white rounded-full shadow-lg hover:bg-primary/90 hover:shadow-xl transition-all flex items-center justify-center group"
      aria-label="Back to top"
    >
      <svg
        className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  );
}
