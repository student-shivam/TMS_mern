import * as React from "react";

function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

const Card = React.forwardRef(({ className = "", ...props }, ref) => (
  <div ref={ref} className={cx("card", className)} {...props} />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef(({ className = "", ...props }, ref) => (
  <div ref={ref} className={cx("card-header", className)} {...props} />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef(({ className = "", ...props }, ref) => (
  <h3 ref={ref} className={cx("card-title", className)} {...props} />
));
CardTitle.displayName = "CardTitle";

const CardContent = React.forwardRef(({ className = "", ...props }, ref) => (
  <div ref={ref} className={cx("card-content", className)} {...props} />
));
CardContent.displayName = "CardContent";

export { Card, CardHeader, CardTitle, CardContent };
