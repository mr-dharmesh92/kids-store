import { Link } from "react-router-dom";

function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  actions,
  children,
}) {
  return (
    <div className="mb-8 rounded-2xl border border-[#E9E5EF] bg-gradient-to-br from-[#EAE4F5] via-[#F2EEF8] to-white p-6 sm:p-8 lg:p-10">
      {breadcrumbs.length > 0 && (
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-[#85808F]"
        >
          {breadcrumbs.map((crumb, idx) => (
            <span key={`${crumb.label}-${idx}`} className="flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {crumb.to ? (
                <Link to={crumb.to} className="transition hover:text-[#30205F]">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-semibold text-[#30205F]">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>
      )}

      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          {eyebrow && (
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.26em] text-[#60458E]">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#30205F] sm:text-4xl">
            {title}
          </h1>
          {description && (
            <p className="mt-3 text-sm leading-6 text-[#24202D]/80 sm:text-base sm:leading-7">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
      </div>

      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}

export default PageHero;
