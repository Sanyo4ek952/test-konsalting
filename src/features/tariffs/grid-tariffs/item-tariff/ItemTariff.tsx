"use client";
import { FC, HTMLAttributes } from "react";
import { TariffResponse } from "@/api/tariffs";
import { cn } from "@/shared/lib";

interface Props extends HTMLAttributes<HTMLButtonElement> {
  className?: string;
  tariffs: TariffResponse;
  setActive: (id: string) => void;
  isActive: boolean;
}
export const ItemTariff: FC<Props> = ({
  className,
  tariffs,
  setActive,
  isActive,
}: Props) => {
  const { price, period, full_price, text, id, is_best } = tariffs;
  const salePercent = Math.round(100 - (price * 100) / full_price);
  const setActiveHandler = () => {
    setActive(id);
  };
  return (
    <button
      onClick={setActiveHandler}
      className={cn(
        "text-white cursor-pointer  relative  h-[100%] bg-[#313637] border border-[#484D4E] px-4 py-7 flex xls:flex-col   rounded-[40px] p-4 text-center   items-center max-xls:gap-10 max-xls:px-20",
        is_best && " xls:flex-row md:gap-10 md:px-20",
        isActive && "border border-primary",
        className,
      )}
    >
      <div
        className={
          "bg-red-500 text-[22px] font-medium rounded-b-[8px] px-2 py-1 absolute top-0 left-[50px] "
        }
      >
        -{salePercent}%
      </div>
      {is_best && (
        <div
          className={cn(
            is_best &&
              "text-primary text-[22px] absolute top-[10px] right-[20px]",
          )}
        >
          хит!
        </div>
      )}
      <div className={"mb-10 flex flex-col pt-7 items-center"}>
        <div className=" mb-7 text-[26px] font-medium">{period}</div>
        <div className={"font-semibold text-[50px] flex flex-col"}>
          {" "}
          <span
            className={cn(
              "whitespace-nowrap leading-none",
              is_best && "text-primary",
            )}
          >
            {price} P
          </span>
          <span className={"text-right text-[#919191] text-2xl line-through "}>
            {full_price} P
          </span>
        </div>
      </div>

      <div className={"leading-snug text-left text-[16px] start"}>{text}</div>
    </button>
  );
};
