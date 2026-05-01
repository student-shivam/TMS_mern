export default function Loader({ className = "", label = "Loading..." }) {
  return (
    <div className={["loader", className].filter(Boolean).join(" ")}>
      <span className="loader__spin" />
      <span className="loader__label">{label}</span>
    </div>
  );
}
