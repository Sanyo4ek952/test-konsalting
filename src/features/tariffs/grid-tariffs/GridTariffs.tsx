"use client";
import { FC } from "react";
import { TariffResponse } from "@/api/tariffsApi";
import { ItemTariff } from "@/features/tariffs/grid-tariffs/item-tariff/ItemTariff";
import { cn } from "@/shared/lib";

interface Props {
  className?: string;
  tariffs: TariffResponse[];
}

export const GridTariffs: FC<Props> = ({ className, tariffs }) => {
  return (
    <div
      className={cn(
        "xls:grid xls:grid-cols-3 flex flex-col grid-cols-1 gap-4 ",
        className,
      )}
    >
      {tariffs.map((tariff) => (
        <ItemTariff
          key={tariff.id}
          className={cn(
            "row-start-2",
            tariff.is_best ? "row-start-1 col-span-3 col-start-1" : undefined,
          )}
          tariff={tariff}
        />
      ))}
    </div>
  );
};
