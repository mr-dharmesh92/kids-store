function SectionHeading({ eyebrow, title, subtitle, align = "left" }) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`mb-8 max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.28em] text-brand-light">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-7 text-muted">{subtitle}</p>
      )}
    </div>
  );
}

export default SectionHeading;
