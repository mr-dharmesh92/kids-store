import { Link } from "react-router-dom";

const VARIANTS = {
  primary:
    "bg-[#30205F] text-white border border-[#30205F] hover:bg-[#60458E] hover:border-[#60458E]",
  secondary:
    "bg-[#EAE4F5] text-[#30205F] border border-[#EAE4F5] hover:bg-[#DDD3EE] hover:border-[#DDD3EE]",
  outline:
    "bg-white text-[#30205F] border border-[#30205F] hover:bg-[#30205F] hover:text-white",
  ghost:
    "bg-transparent text-[#30205F] border border-transparent hover:bg-[#EAE4F5]",
  destructive:
    "bg-red-50 text-red-700 border border-red-200 hover:bg-red-100",
  subtle:
    "bg-white text-[#24202D] border border-[#E9E5EF] hover:border-[#A58BCB] hover:text-[#30205F]",
};

const SIZES = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-6 text-xs",
  lg: "h-12 px-7 text-sm",
};

function Button({
  children,
  to,
  href,
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  ...rest
}) {
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-full font-bold uppercase tracking-[0.12em] transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50",
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={classes}
      {...rest}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}

export default Button;
