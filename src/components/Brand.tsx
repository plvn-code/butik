/** The BUTIK wordmark — heavy geometric capitals, as on the shop's avatar. Each letter can rise in on load. */
export function Wordmark({ className = "", animate = false }: { className?: string; animate?: boolean }) {
  return (
    <span className={`word${animate ? " is-anim" : ""} ${className}`} aria-label="BUTIK">
      {"BUTIK".split("").map((ch, i) => (
        <span key={i} aria-hidden style={{ "--i": i } as React.CSSProperties}>
          {ch}
        </span>
      ))}
    </span>
  );
}
