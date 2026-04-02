import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const cryptoNewsHeaders = {
  "x-rapidapi-key": "00f534f4b2msh5f19c2cfb791cd9p1491dcjsn31105fa313fe",
  "x-rapidapi-host": "real-time-news-data.p.rapidapi.com",
};

const baseUrl = "https://real-time-news-data.p.rapidapi.com";

const createRequest = ({ newsCategory, count }) => ({
  url: "/search",
  params: {
    query: newsCategory,
    limit: count,
    time_published: "anytime",
    country: "US",
    lang: "en",
  },
  headers: cryptoNewsHeaders,
});

export const cryptoNewsApi = createApi({
  reducerPath: "cryptoNewsApi",
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getCryptoNews: builder.query({
      query: ({ newsCategory, count }) =>
        createRequest({ newsCategory, count }),
    }),
  }),
});

export const { useGetCryptoNewsQuery } = cryptoNewsApi;
