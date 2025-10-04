import { FC } from "react";
import Image from "next/image";
import { cn } from "@/shared/lib";
import { GridTariffs } from "@/features/tariffs/grid-tariffs/GridTariffs";
import { fetchPosts } from "@/api/tariffs";
interface Props {
  className?: string;
}
export const Tariffs: FC<Props> = async ({ className }) => {
  const tariffs = await fetchPosts();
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
      <div>
        <GridTariffs tariffs={tariffs} />
      </div>
    </div>
  );
};
