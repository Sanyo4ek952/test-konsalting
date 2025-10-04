import { Title } from "@/shared/components";
import { Tariffs } from "@/features";

export default function Home() {
  return (
    <div className={" min-h-screen p-4 "}>
      <div className={"flex flex-col items-center justify-center"}>
        <Title className={"mb-28"}>
          Выбери подходящий для себя{" "}
          <span className={"text-primary"}>тариф</span>
        </Title>
        <Tariffs />
      </div>
    </div>
  );
}
