import * as React from "react";

function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

const Textarea = React.forwardRef(({ className = "", ...props }, ref) => (
  <textarea ref={ref} className={cx("textarea", className)} {...props} />
));
Textarea.displayName = "Textarea";

export default Textarea;
