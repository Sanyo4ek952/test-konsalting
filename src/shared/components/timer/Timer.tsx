"use client";
import { FC, useEffect, useState } from "react";
import { cn } from "@/shared/lib/utils";

interface Props {
  className?: string;
  seconds?: number;
  minutes: number;
  endTime: number;
}
export const Timer: FC<Props> = (props) => {
  const [seconds, setSeconds] = useState(props.seconds ? props.seconds : 59);
  const [minutes, setMinutes] = useState(props.minutes);

  useEffect(() => {
    if (minutes <= 0 && seconds == 0) return;
    if (seconds <= 0) {
      setMinutes((prev) => prev - 1);
      setSeconds(59);
    }
    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [seconds]);
  return (
    <div
      className={cn(
        "text-[40px] max-md:text-[32px] max-xs:text-[28px] font-bold",
        minutes === 0 && seconds <= props.endTime
          ? "text-red-500"
          : "text-[#FFBB00]",
        props.className,
      )}
    >
      {minutes < 10 ? `0${minutes}` : minutes}:
      {seconds < 10 ? `0${seconds}` : seconds}
    </div>
  );
};
