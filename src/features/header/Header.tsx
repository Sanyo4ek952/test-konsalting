"use client";
import { FC, useEffect } from "react";
import { cn } from "@/shared/lib";
import { Timer } from "@/shared/components";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { decrementSecond } from "@/store/slices/timerSlice";

interface Props {
  className?: string;
}
export const Header: FC<Props> = ({ className }) => {
  const dispatch = useAppDispatch();
  const { seconds, minutes, endTime } = useAppSelector((state) => state.time);

  useEffect(() => {
    const interval = setInterval(() => {
      if (minutes === 0 && seconds === 0) {
        clearInterval(interval);
        return;
      }
      dispatch(decrementSecond());
    }, 1000);

    return () => clearInterval(interval);
  }, [minutes, seconds, dispatch]);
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
      <Timer minutes={minutes} seconds={seconds} endTime={endTime} />
    </header>
  );
};
