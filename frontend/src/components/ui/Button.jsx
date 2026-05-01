import * as React from "react";

function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

const Button = React.forwardRef(
  (
    { className = "", variant = "default", size = "default", asChild = false, ...props },
    ref
  ) => {
    const Comp = asChild ? "span" : "button";

    const variantClass =
      variant === "outline"
        ? "btn btn-outline"
        : variant === "ghost"
          ? "btn btn-ghost"
          : variant === "destructive"
            ? "btn btn-danger"
            : "btn btn-primary";

    const sizeClass = size === "icon" ? "icon-btn" : "";

    return (
      <Comp
        ref={ref}
        className={cx(variantClass, sizeClass, className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
