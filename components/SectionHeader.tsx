export default function SectionHeader({
  index,
  title,
  caption,
}: {
  index: string;
  title: string;
  caption?: string;
}) {
  return (
    <div className="border-t hairline pt-8 mb-16 md:mb-20 flex items-baseline justify-between gap-8 flex-wrap">
      <div className="flex items-baseline gap-6">
        <span className="kicker">{index}</span>
        <h2 className="serif-display text-4xl md:text-6xl tracking-tightest">{title}</h2>
      </div>
      {caption && (
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
          {caption}
        </p>
      )}
    </div>
  );
}
