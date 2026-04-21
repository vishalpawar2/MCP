/**
 * Icons aligned to Figma MAPS libraries:
 * - `4141:14096` Logo Library — platform marks (20×20, filled monochrome).
 * - `3867:5024` Icon Library — `Right` (3950:8774), `Settings` (3118:5102), `Upload` (2709:3318),
 *   `In Progress` (4340:20569), `Check Mark` / `Cancel` (3950:8773 / 3950:8771) for footer chips.
 * Strokes use `currentColor` for theme tokens; fills use `currentColor` on platform logos.
 */

/** Icon Library — `Right` (navigate / chevron). */
export function IconAppCardRight({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M9 18l6-6-6-6"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Icon Library — `Settings` (3118:5102). */
export function IconAppCardSettings({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M12 15a3 3 0 100-6 3 3 0 000 6z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.6a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Icon Library — `Upload` (2709:3318). */
export function IconAppCardUpload({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Logo Library — `Apple Inc` (4141:14188 / 3950:8776), filled. */
export function IconAppCardAppleLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M16.125 1.125c.125 1.375-.375 2.75-1.25 3.75-.875.875-2.375 1.5-3.75 1.25-.125-1.25.5-2.625 1.375-3.625.875-1 2.5-1.75 3.625-1.375zm3.75 10.75c-.125-3.5 2.875-5.25 3-5.375-1.625-2.375-4.125-2.75-5-2.75-2.125-.25-4.125 1.25-5.25 1.25-1.125 0-2.875-1.25-4.75-1.125-2.5.125-4.75 1.5-6 3.75-2.625 4.5-.625 11.125 1.875 14.75 1.25 1.75 2.75 3.75 4.75 3.625 1.875-.125 2.625-1.25 4.875-1.25 2.25 0 2.875 1.25 4.875 1.125 2-.125 3.25-1.75 4.5-3.5 1.375-2 1.875-4 1.875-4.125-.125-.125-3.625-1.375-3.75-5.375z" />
    </svg>
  );
}

/** Logo Library — `Android OS` (4141:14186 / 3950:8779), filled mascot. */
export function IconAppCardAndroidLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0001.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.551 0 .9993.4482.9993.9993 0 .5511-.4483.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.2439 13.8533 7.8508 12 7.8508s-3.5902.3931-5.1349 1.0857L4.8429 5.4335a.4161.4161 0 00-.5676-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.186.8532 13.3064.8532 15.8597c0 .1145.0017.231.0051.3486h22.2834c.0033-.1176.0051-.2341.0051-.3486 0-2.5532-1.8357-4.6734-4.3815-5.5383" />
    </svg>
  );
}

/**
 * Icon Library — `In Progress` (4340:20568) — dashed ring + hand; pair with `animate-spin` for processing.
 */
export function IconAppCardInProgress({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeDasharray="5 4"
      />
      <path
        d="M12 12l2.5-1.5M12 12V7.5"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Chip — `Check Mark` (3950:8773) at 16px. */
export function IconAppCardChipCheck({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth={1.5} />
      <path
        d="M8.5 12.2l2.2 2.2L15.5 9"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Chip — `Cancel` (3950:8771) — circle + X at 16px. */
export function IconAppCardChipCancel({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth={1.5} />
      <path
        d="M9 9l6 6M15 9l-6 6"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </svg>
  );
}
