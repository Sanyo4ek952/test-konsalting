"use client";
import { FC, useState } from "react";
import { TariffResponse } from "@/api/tariffs";
import { ItemTariff } from "@/features/tariffs/grid-tariffs/item-tariff/ItemTariff";
import { cn } from "@/shared/lib";

interface Props {
  className?: string;
  tariffs: TariffResponse[];
}

export const GridTariffs: FC<Props> = ({ className, tariffs }) => {
  //Из за того что на сервере айди совподают меняю id
  const newTariffs = tariffs
    .map((tariff, ind) => ({
      ...tariff,
      id: tariff.id + ind,
    }))
    .reverse();

  const [activeTariff, setActiveTariff] = useState("");

  return (
    <div className="container max-w-[748px] mx-auto p-4">
      {/* Основная сетка */}

      <div className="xls:grid xls:grid-cols-3 flex flex-col grid-cols-1 gap-4 ">
        {newTariffs &&
          newTariffs.map((tariff, ind) => (
            <ItemTariff
              key={tariff.id + ind}
              setActive={setActiveTariff}
              isActive={tariff.id + ind === activeTariff + ind}
              className={cn(
                "row-start-2",
                tariff.is_best
                  ? "row-start-1 col-span-3 col-start-1"
                  : undefined,
              )}
              tariffs={tariff}
            />
          ))}

        {/*<ItemTariff className={"col-span-3"} tariffs={bestTariff[0]} />*/}

        {/*<ItemTariff className={"row-start-2"} tariffs={regularTariffs[0]} />*/}

        {/*<div className="row-start-2">*/}
        {/*  {" "}*/}
        {/*  <ItemTariff tariffs={regularTariffs[1]} />*/}
        {/*</div>*/}
        {/*<div className="row-start-2">*/}
        {/*  {" "}*/}
        {/*  <ItemTariff tariffs={regularTariffs[2]} />*/}
        {/*</div>*/}
      </div>

      {/*<div className={"grid grid-cols-1 gap-3 lg:grid-cols-4"}>*/}
      {/*  {tariffs &&*/}
      {/*    tariffs.map((tariff) => (*/}
      {/*      <ItemTariff key={tariff.id} tariffs={tariff} />*/}
      {/*    ))}*/}
      {/*</div>*/}
    </div>
  );
};
