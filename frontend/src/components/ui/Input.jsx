import * as React from "react";

function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

const Input = React.forwardRef(({ className = "", type, ...props }, ref) => (
  <input ref={ref} type={type} className={cx("input", className)} {...props} />
));

Input.displayName = "Input";

export default Input;
