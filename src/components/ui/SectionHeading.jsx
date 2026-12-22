function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left';

  return (
    <div className={`mb-8 ${alignment}`}>
      {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-[#5A322A]">{eyebrow}</p>}
      <h2 className="text-2xl font-black tracking-tight text-[#5A322A] sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-3 max-w-2xl text-base leading-7 text-[#6B4A42]">{subtitle}</p>}
    </div>
  );
}

export default SectionHeading;
