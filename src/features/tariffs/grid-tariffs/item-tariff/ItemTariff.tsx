"use client";
import { FC, HTMLAttributes, useEffect, useState } from "react";
import { TariffResponse } from "@/api/tariffs";
import { cn } from "@/shared/lib";
import { setActiveTariff } from "@/store/slices/tariffActiveSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

interface Props extends HTMLAttributes<HTMLButtonElement> {
  className?: string;
  tariff: TariffResponse;
}
export const ItemTariff: FC<Props> = ({ className, tariff }: Props) => {
  const dispatch = useAppDispatch();
  const activeTariff = useAppSelector((state) => state.tariff.activeTariff);
  const { seconds, minutes } = useAppSelector((store) => store.time);
  const endTime = seconds + minutes === 0;
  const { price, period, full_price, text, id, is_best } = tariff;
  const salePercent = Math.round(100 - (price * 100) / full_price);
  const setActiveHandler = () => {
    dispatch(setActiveTariff(tariff));
  };
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    if (endTime) {
      // когда таймер закончился, показываем новую цену с анимацией
      setAnimate(true);
      const timer = setTimeout(() => {
        setAnimate(false);
      }, 300); // длительность анимации
      return () => clearTimeout(timer);
    }
  }, [endTime, price]);
  console.log(activeTariff === tariff);
  return (
    <button
      onClick={setActiveHandler}
      className={cn(
        "text-white cursor-pointer  relative  h-[100%] bg-[#313637] border border-[#484D4E] px-4  py-8 flex xls:flex-col   rounded-[40px]  text-center   items-center max-xls:gap-10 max-xls:px-20 max-md:px-7",
        is_best && " xls:flex-row md:gap-10 md:px-20",
        activeTariff?.id === id && "border border-primary",
        className,
      )}
    >
      <div
        className={
          "bg-red-500 text-[22px] max-md:text-[16px] max-xs:text-[13px] font-medium rounded-b-[8px] px-2 py-1 absolute top-0 md:left-[50px]  max-md:right-[50px] "
        }
      >
        -{salePercent}%
      </div>
      {is_best && (
        <div
          className={cn(
            is_best &&
              "text-primary text-[22px] max-md:text-[16px] max-xs:text-[13px]  font-medium absolute top-[10px] right-[20px] max-md:right-[14px]",
          )}
        >
          хит!
        </div>
      )}
      <div className={"md:mb-10 flex flex-col md:pt-7 items-center"}>
        <div className=" md:mb-7 text-[26px] max-md:text-[18px] max-xs:text-[14px] font-medium">
          {period}
        </div>
        <div className={"font-semibold text-[50px]  flex flex-col"}>
          {" "}
          <span
            className={cn(
              "whitespace-nowrap max-md:text-[34px] max-xs:text-[30px] leading-none",
              "transition-all duration-300 ease-out",
              animate
                ? "translate-y-[-100%] opacity-0"
                : "translate-y-0 opacity-100",
              is_best ? "text-primary" : "text-gray-400",
            )}
          >
            {!endTime ? price : full_price} P
          </span>
          {!endTime && (
            <span
              className={cn(
                "text-right text-[#919191] text-2xl max-md:text-[16px] max-xs:text-[14px] line-through ",
              )}
            >
              {full_price} P
            </span>
          )}
        </div>
      </div>

      <div
        className={
          "leading-snug text-left text-[16px] max-md:text-[14px] start"
        }
      >
        {text}
      </div>
    </button>
  );
};
