"use client";
import { FC } from "react";
import { cn } from "@/shared/lib";

interface CheckboxProps {
  className?: string;
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  error?: string;
}

export const Checkbox: FC<CheckboxProps> = ({
  label,
  checked = false,
  onChange,
  className,
  error,
}) => {
  return (
    <label
      className={cn(
        "flex items-start gap-3 cursor-pointer max-w-[600px] select-none",
        className,
      )}
    >
      <span className="relative flex items-center justify-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange?.(e.target.checked)}
          className="peer appearance-none w-7 h-7 border border-gray-600 rounded-md bg-[#1c1f20]
                     checked:bg-primary transition-colors duration-300 cursor-pointer"
        />
        <svg
          className="absolute w-5 h-5 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-300"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={3}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </span>

      <div>
        {label && <span className="text-gray-200 text-sm">{label}</span>}
        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      </div>
    </label>
  );
};
