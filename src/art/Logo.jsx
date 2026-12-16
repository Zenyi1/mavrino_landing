// The first circle: nested circles seen from above, descending to the watched core.
export function Mark({size = 32}) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="24" cy="30" r="14" fill="none" stroke="currentColor" strokeWidth="2.2" opacity=".6" />
      <circle cx="24" cy="35.6" r="8.4" fill="none" stroke="currentColor" strokeWidth="1.8" opacity=".35" />
      <circle cx="24" cy="40.2" r="3.4" fill="var(--mark-core, var(--brand-orange))" />
    </svg>
  );
}
