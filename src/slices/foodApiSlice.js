import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const userApi = createApi({
  reducerPath: "userApi",

  baseQuery: fetchBaseQuery({
    baseUrl: `https://dummyjson.com/recipes?`,
  }),

  endpoints: (builder) => ({
    getUsers: builder.query({
      query: (number) => `limit=${number}`,
    }),
  }),
});

export const { useGetUsersQuery } = userApi;
