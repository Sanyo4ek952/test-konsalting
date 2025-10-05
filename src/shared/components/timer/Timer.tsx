"use client";
import { FC } from "react";
import { cn } from "@/shared/lib/utils";

interface Props {
  className?: string;
  seconds: number;
  minutes: number;
  endTime: number;
}
export const Timer: FC<Props> = ({ className, seconds, minutes, endTime }) => {
  return (
    <div
      className={cn(
        "text-[40px] max-md:text-[32px] max-xs:text-[28px] font-bold",
        minutes === 0 && seconds <= endTime ? "text-red-500" : "text-[#FFBB00]",
        className,
      )}
    >
      {minutes < 10 ? `0${minutes}` : minutes}:
      {seconds < 10 ? `0${seconds}` : seconds}
    </div>
  );
};
