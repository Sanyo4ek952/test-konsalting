"use client";
import { FC, useState } from "react";
import Image from "next/image";
import { cn } from "@/shared/lib";
import { GridTariffs } from "@/features/tariffs/grid-tariffs/GridTariffs";
import { InfoTariff } from "@/features/tariffs/grid-tariffs/info-tariff/InfoTariff";
import { Button, Checkbox } from "@/shared/components";
import { useGetTariffsQuery } from "@/api/tariffsApi";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";

interface Props {
  className?: string;
}
export const Tariffs: FC<Props> = ({ className }) => {
  const { data: tariffs = [], isLoading } = useGetTariffsQuery();
  const activeTariff = useSelector(
    (state: RootState) => state.tariff.activeTariff,
  );
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!activeTariff) {
      setError("Добавте тариф");
      return;
    }
    if (!checked) {
      setError("Вы должны согласиться с условиями");
    } else {
      setError("");
      alert("✅ Отправлено!");
    }
  };

  if (isLoading) return <div>Загрузка...</div>;
  return (
    <div
      className={cn(
        "flex gap-20 items-center justify-center max-md:flex-col",
        className,
      )}
    >
      <div className={"max-md:w-[124px] md:min-w-[240px]"}>
        <Image src={"/man.png"} alt={"man"} width={380} height={200} />
      </div>
      <div className={"max-w-[748px] flex flex-col "}>
        <GridTariffs tariffs={tariffs} className={"mb-5"} />
        <InfoTariff className={"mb-7"} />
        <Checkbox
          checked={checked}
          onChange={setChecked}
          error={error}
          label={
            "Я согласен с офертой рекуррентных платежей и Политикой конфиденциальности "
          }
          className={"mb-3 flex items-center"}
        />
        <Button
          onClick={handleSubmit}
          className={"mb-3 md:min-w-[350px] md:self-start "}
          text={"Купить"}
        />
        <div>
          Нажимая кнопку «Купить», Пользователь соглашается на разовое списание
          денежных средств для получения пожизненного доступа к приложению.
          Пользователь соглашается, что данные кредитной/дебетовой карты будут
          сохранены для осуществления покупок дополнительных услуг сервиса в
          случае желания пользователя.
        </div>
      </div>
    </div>
  );
};
