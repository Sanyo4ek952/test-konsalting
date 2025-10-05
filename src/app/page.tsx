"use client";
import { Title } from "@/shared/components";
import { ReturnGuarantee, Tariffs } from "@/features";

export default function Home() {
  return (
    <div className={" min-h-screen p-4 max-w-[1220px] mx-auto"}>
      <div className={"flex flex-col items-center justify-center"}>
        <Title className={"mb-28"}>
          Выбери подходящий для себя{" "}
          <span className={"text-primary"}>тариф</span>
        </Title>
        <Tariffs className={"mb-15"} />
        <ReturnGuarantee />
      </div>
    </div>
  );
}
