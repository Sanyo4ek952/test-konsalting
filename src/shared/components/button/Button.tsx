import { ButtonHTMLAttributes, FC } from "react";
import { cn } from "@/shared/lib";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  text: string;
}
export const Button: FC<Props> = ({ className, text, ...rest }) => {
  return (
    <button
      className={cn(
        "flex text-[20px] cursor-pointer font-bold text-black items-center px-33 py-5 rounded-[20px] bg-primary",
        className,
      )}
      {...rest}
    >
      {text}
    </button>
  );
};
