"use client";
import { FC } from "react";
import { cn } from "@/shared/lib";

interface CheckboxProps {
  className?: string;
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  error: string;
}

export const Checkbox: FC<CheckboxProps> = ({
  label,
  checked,
  onChange,
  className,
  error,
}) => {
  return (
    <label
      className={cn(
        "flex relative items-center gap-3 cursor-pointer max-w-[600px]",
        className,
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="w-4 h-4 accent-blue-600"
      />
      <div className={""}>
        {label && <span>{label}</span>}
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>
    </label>
  );
};
