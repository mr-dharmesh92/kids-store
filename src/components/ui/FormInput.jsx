function inputClasses(hasError, extra = "") {
  return [
    "w-full rounded-xl border bg-white px-4 text-sm text-[#24202D] outline-none transition placeholder:text-[#85808F]",
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
      : "border-[#E9E5EF] focus:border-[#60458E] focus:ring-2 focus:ring-[#EAE4F5]",
    extra,
  ]
    .filter(Boolean)
    .join(" ");
}

export function FormInput({
  id,
  label,
  error,
  hint,
  className = "",
  rightElement,
  ...rest
}) {
  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#24202D]"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={inputClasses(
            Boolean(error),
            `h-11 ${rightElement ? "pr-11" : ""} ${className}`
          )}
          {...rest}
        />
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightElement}
          </div>
        )}
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-[#85808F]">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function FormTextarea({
  id,
  label,
  error,
  rows = 3,
  className = "",
  ...rest
}) {
  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#24202D]"
        >
          {label}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClasses(Boolean(error), `py-3 ${className}`)}
        {...rest}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
