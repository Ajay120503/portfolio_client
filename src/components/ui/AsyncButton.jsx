import { Ellipsis } from "lucide-react";

// Both labels stay in the same grid cell, reserving the larger intrinsic width.
export default function AsyncButton({
  busy = false,
  busyLabel = "Saving…",
  children,
  icon,
  className = "",
  disabled = false,
  type = "button",
  ...props
}) {
  return (
    <button
      {...props}
      type={type}
      className={`btn async-button ${className} ${busy ? "is-busy" : ""}`}
      disabled={disabled || busy}
      aria-busy={busy}
    >
      <span className="async-button-icon" aria-hidden="true">
        {busy ? <Ellipsis size={18} /> : icon}
      </span>
      <span className="async-button-labels">
        <span className="async-button-idle" aria-hidden={busy}>
          {children}
        </span>
        <span className="async-button-busy" aria-hidden={!busy}>
          {busyLabel}
        </span>
      </span>
    </button>
  );
}
