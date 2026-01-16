import React from "react";

interface SelectOption<T = string> {
  label: string;
  value: T;
}

interface SelectProps<T = string> extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "onChange" | "value"> {
  options: SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

function Select<T extends string>({ options, value, onChange, className = "", ...props }: SelectProps<T>) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as T)}
      className={`border rounded px-3 py-1 bg-white text-sm ${className}`}
      {...props}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

export default Select;
