import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export type TariffResponse = {
  id: string;
  price: number;
  period: string;
  full_price: number;
  is_best: boolean;
  text: string;
};
// Define a service using a base URL and expected endpoints
export const tariffsApi = createApi({
  reducerPath: "tariffsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://t-core.fit-hub.pro/Test/" }),
  endpoints: (build) => ({
    getTariffs: build.query<TariffResponse[], void>({
      query: () => `GetTariffs`,
      transformResponse: (response: TariffResponse[]) => {
        //ПОТОМУ ЧТО НА СЕРВЕРЕ ОДИНАКОВЫЕ ID
        return response
          .map((tariff) => ({
            ...tariff,
            id: crypto.randomUUID(),
          }))
          .reverse();
      },
    }),
  }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetTariffsQuery } = tariffsApi;
