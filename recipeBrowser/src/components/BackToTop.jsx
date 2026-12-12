import { useEffect, useState } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkPosition = () => setVisible(window.scrollY > 500);
    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });
    return () => window.removeEventListener("scroll", checkPosition);
  }, []);

  if (!visible) return null;

  function goToTop() {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document
      .querySelector("nav a, main a, main button")
      ?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <button
      type="button"
      onClick={goToTop}
      aria-label="Back to top"
      title="Back to top"
      className="fixed right-4 bottom-4 z-40 grid size-11 cursor-pointer place-items-center rounded-full bg-chocolate text-cream shadow-lg hover:bg-toast-dark sm:right-6 sm:bottom-6"
    >
      <svg
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 11l7-7 7 7M12 4v16" />
      </svg>
    </button>
  );
}
