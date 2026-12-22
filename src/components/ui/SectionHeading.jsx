function SectionHeading({ eyebrow, title, subtitle, align = "left" }) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`mb-7 max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.26em] text-[#60458E]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#30205F] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm leading-6 text-[#85808F] sm:text-base sm:leading-7">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
