import React from "react";
import "../../styles/global.css";

interface InputProps {
  label?: string;
  placeholder?: string;
  type?: string;
  value?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  placeholder = "",
  type = "text",
  value,
  onChange,
  error,
}) => (
  <div style={{ marginBottom: 12 }}>
    {label && <label style={{ fontWeight: 500, fontSize: 14 }}>{label}</label>}
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={error ? "input-error" : ""}
    />
    {error && <div style={{ color: "#f59e42", fontSize: 12 }}>{error}</div>}
  </div>
);

export default Input;