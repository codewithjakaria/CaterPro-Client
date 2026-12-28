import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
} from "react";
import Spinner from "@/components/ui/spinner";

function classes(base: string, extra?: string) {
  return extra ? base + " " + extra : base;
}

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={classes("ui-container", className)} {...props} />;
}

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={classes("ui-card", className)} {...props} />;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "saffron";
  loading?: boolean;
  loadingText?: string;
};

export function Button({
  variant = "primary",
  className,
  type = "button",
  loading = false,
  loadingText,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={classes("ui-button ui-button--" + variant, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Spinner className="h-4 w-4" />}
      {loading && loadingText ? loadingText : children}
    </button>
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={classes("ui-input", className)} {...props} />;
}

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: "success" | "neutral" | "pending";
};

export function Badge({ variant = "neutral", className, ...props }: BadgeProps) {
  return <span className={classes("ui-badge ui-badge--" + variant, className)} {...props} />;
}

export function FormField({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}
