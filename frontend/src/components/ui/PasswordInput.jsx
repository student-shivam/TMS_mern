import { useState } from "react";
import Input from "./Input";
import { Button } from "./Button";

export default function PasswordInput({ className = "", ...props }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="password-field">
      <Input
        type={visible ? "text" : "password"}
        className={["password-field__input", className].filter(Boolean).join(" ")}
        {...props}
      />
      <Button
        type="button"
        onClick={() => setVisible((v) => !v)}
        variant="ghost"
        className="password-field__toggle"
        aria-label={visible ? "Hide password" : "Show password"}
      >
        {visible ? "Hide" : "Show"}
      </Button>
    </div>
  );
}
