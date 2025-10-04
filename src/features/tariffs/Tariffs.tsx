"use client";
import { FC, useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/shared/lib";
import { GridTariffs } from "@/features/tariffs/grid-tariffs/GridTariffs";
import { fetchPosts, TariffResponse } from "@/api/tariffs";
import { InfoTariff } from "@/features/tariffs/grid-tariffs/info-tariff/InfoTariff";
import { Button, Checkbox } from "@/shared/components";
interface Props {
  className?: string;
}
export const Tariffs: FC<Props> = ({ className }) => {
  const [tariffs, setTariffs] = useState<TariffResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!checked) {
      setError("Вы должны согласиться с условиями");
    } else {
      setError("");
      alert("✅ Отправлено!");
    }
  };
  useEffect(() => {
    async function fetchData() {
      const data = await fetchPosts();
      setTariffs(data);
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) return <div>Загрузка...</div>;
  return (
    <div
      className={cn(
        "flex gap-20 items-center justify-center max-md:flex-col",
        className,
      )}
    >
      <div className={"max-md:w-[124px]"}>
        <Image src={"/man.png"} alt={"man"} width={380} height={200} />
      </div>
      <div className={"max-w-[748px]"}>
        <GridTariffs tariffs={tariffs} className={"mb-5"} />
        <InfoTariff className={"mb-7"} />
        <Checkbox
          checked={checked}
          onChange={setChecked}
          error={error}
          label={
            "Я согласен с офертой рекуррентных платежей и Политикой конфиденциальности "
          }
          className={"mb-3"}
        />
        <Button onClick={handleSubmit} className={"mb-3"} text={"Купить"} />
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
