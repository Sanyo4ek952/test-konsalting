import { FC } from "react";
import { cn } from "@/shared/lib";

interface Props {
  className?: string;
}
export const ReturnGuarantee: FC<Props> = ({ className }) => {
  return (
    <div
      className={cn(
        "flex flex-col border border-[#484D4E] p-5 rounded-[30px] ",
        className,
      )}
    >
      <div
        className={
          "text-[#81FE95] font-medium self-start mb-7  max-md:text-[18px] bg-[#2D3233] border border-[#81FE95] rounded-[30px] text-[28px] px-7 py-4 max-md:py-3 max-md:px-4"
        }
      >
        гарантия возврата 30 дней
      </div>
      <div className={"text-[24px] max-md:text-[14px]"}>
        Мы уверены, что наш план сработает для тебя и ты увидишь видимые
        результаты уже через 4 недели! Мы даже готовы полностью вернуть твои
        деньги в течение 30 дней с момента покупки, если ты не получишь видимых
        результатов.
      </div>
    </div>
  );
};
