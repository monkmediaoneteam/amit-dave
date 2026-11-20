/** External-link arrow as SVG, so no system ever swaps it for an emoji. */
export function ExtIcon() {
  return (
    <svg className="ext-icon" width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 9 9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
