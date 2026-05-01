export default function Skeleton({ className, ...props }) {
  return (
    <div
      className={["skeleton", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
