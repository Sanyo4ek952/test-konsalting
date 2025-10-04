import { FC, ReactNode } from "react";
import { cn } from "@/shared/lib";

interface Props {
  className?: string;
  children?: ReactNode;
}
export const Title: FC<Props> = ({ className, children }) => {
  return (
    <h2
      className={cn(
        "text-white font-bold text-[40px] max-md:text-[24px] max-xs:text-[22px] ",
        className,
      )}
    >
      {children}
    </h2>
  );
};
