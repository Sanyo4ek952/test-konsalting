import { FC } from "react";
import Image from "next/image";
import { cn } from "@/shared/lib";
interface Props {
  className?: string;
}
export const Tariffs: FC<Props> = ({ className }) => {
  return (
    <div className={cn("flex", className)}>
      <div>
        <Image src={"/man.png"} alt={"man"} width={200} height={200} />
      </div>
      <div></div>
    </div>
  );
};
