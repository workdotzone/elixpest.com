"use client";

export default function BackToTop() {
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="absolute right-4 bottom-4 text-white/70 hover:text-theme-colored2 transition-colors text-2xl leading-none"
    >
      <i className="fa fa-angle-up" />
    </button>
  );
}
