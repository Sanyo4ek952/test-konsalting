import { FC } from "react";
import { AlertIcon } from "@/shared/icons/Alert";
import { cn } from "@/shared/lib";

interface Props {
  className?: string;
}
export const InfoTariff: FC<Props> = ({ className }) => {
  return (
    <div
      className={cn(
        " bg-[#2D3233] rounded-[20px] max-w-[500px] gap-4 flex justify-center items-center px-5 py-4",
        className,
      )}
    >
      <AlertIcon width={48} height={24} />
      <span>
        Следуя плану на 3 месяца и более, люди получают в 2 раза лучший
        результат, чем за 1 месяц
      </span>
    </div>
  );
};
