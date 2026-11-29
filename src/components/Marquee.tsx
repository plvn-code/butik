/** Endless running line (CSS animation; pauses for reduced motion). */
export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`mq ${className}`} aria-label={items.join(" · ")}>
      <div className="mq-belt" aria-hidden>
        {[0, 1].map((k) => (
          <div key={k} className="mq-row">
            {row.map((t, i) => (
              <span key={i}>
                {t}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
