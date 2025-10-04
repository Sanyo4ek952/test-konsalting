import { FC } from "react";
import { cn } from "@/shared/lib";
import { Timer } from "@/shared/components";

interface Props {
  className?: string;
}
export const Header: FC<Props> = ({ className }) => {
  return (
    <header
      className={cn(
        "bg-[#1D5B43] text-[40px] px-3 text-[#FFF] flex flex-col items-center",
        className,
      )}
    >
      <h3 className={" max-md:text-[18px] max-xs:text-[14px] font-semibold"}>
        Успейте открыть пробную неделю
      </h3>
      <Timer minutes={2} endTime={30} />
    </header>
  );
};
