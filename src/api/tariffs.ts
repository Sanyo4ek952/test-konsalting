import axios from "axios";

export type TariffResponse = {
  id: string;
  price: number;
  period: string;
  full_price: number;
  is_best: boolean;
  text: string;
};
export async function fetchPosts(): Promise<TariffResponse[]> {
  const response = await axios.get(
    "https://t-core.fit-hub.pro/Test/GetTariffs",
  );
  const posts: TariffResponse[] = [
    {
      id: "1",
      price: 500,
      period: "123",
      full_price: 2000,
      is_best: false,
      text: "Чтобы получить первые результаты",
    },
    {
      id: "2",
      price: 500,
      period: "123",
      full_price: 3000,
      is_best: false,
      text: "Чтобы получить первые результаты",
    },
    {
      id: "3",
      price: 500,
      period: "123",
      full_price: 4000,
      is_best: false,
      text: "Чтобы получить первые результаты",
    },
    {
      id: "4",
      price: 500,
      period: "123",
      full_price: 6000,
      is_best: true,
      text: "Чтобы получить первые результаты",
    },
  ];
  return response.data;
}
