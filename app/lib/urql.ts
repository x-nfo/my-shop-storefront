import { cacheExchange, createClient, fetchExchange } from "urql";

export const client = createClient({
  url: "http://localhost:3000/shop-api",
  exchanges: [cacheExchange, fetchExchange],
});
