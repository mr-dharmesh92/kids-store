import { Link } from "react-router-dom";

function EmptyState({ icon, title, description, actionLabel, actionTo, onAction }) {
  return (
    <div className="rounded-3xl border border-taupe bg-white p-10 text-center shadow-sm">
      {icon && (
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sand text-brand">
          {icon}
        </div>
      )}
      <h2 className="text-2xl font-bold text-ink">{title}</h2>
      {description && (
        <p className="mx-auto mt-3 max-w-md text-muted">{description}</p>
      )}
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
        >
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !actionTo && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
