import type { ButtonProps } from "./types";

const VARIANTS = {
  primary:
    "border-transparent bg-primary text-background hover:bg-primary-hover",
  secondary:
    "border-border bg-surface-secondary text-foreground hover:border-border-hover",
  background:
    "border-border bg-background text-foreground hover:bg-surface-secondary",
};

const Button = ({
  children,
  variant = "primary",
  className = "",
  type = "button",
  disabled,
  textSize = "text-sm",
  ...props
}: ButtonProps) => (
  <button
    type={type}
    disabled={disabled}
    className={`
      inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
      ${textSize}
      ${VARIANTS[variant]}
      ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}
      ${className}
    `}
    {...props}
  >
    {children}
  </button>
);

export default Button;
