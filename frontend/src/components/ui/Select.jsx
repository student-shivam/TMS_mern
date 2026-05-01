import * as React from "react";

function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

const Select = React.forwardRef(({ className = "", ...props }, ref) => (
  <select ref={ref} className={cx("select", className)} {...props} />
));
Select.displayName = "Select";

export default Select;
