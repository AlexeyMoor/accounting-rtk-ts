import {base_url} from "../../utils/constants.ts";
import {createApi} from "@reduxjs/toolkit/query/react";
import {fetchBaseQuery} from "@reduxjs/toolkit/query";
import type {UserData, UserProfile, UserRegister} from "../../utils/types";

export const accountApi = createApi({
  reducerPath: 'account',
  tagTypes: ['profile'], // Тэг для кэширования данных профиля пользователя
  baseQuery: fetchBaseQuery({baseUrl: base_url}),
  endpoints: builder => ({
    registerUser: builder.mutation<UserProfile, UserRegister>({
      query: user => ({
        url: `/account/register`,
        method: 'POST',
        body: user
      })
    }),

    fetchUser: builder.query<UserProfile, string>({
      query: token => ({
        url: `/account/login`,
        method: 'POST',
        headers: {
          Authorization: token
        }
      }),
      providesTags: ['profile'] // Помечаем, что этот запрос предоставляет данные профиля пользователя
    }),

    updateUser: builder.mutation<UserProfile, { login: string, token: string, userData: Omit<UserData, 'login'> }>({
      query: ({userData, login, token}) => ({
        url: `/account/user/${login}`,
        method: 'PATCH',
        body: userData,
        headers: {
          Authorization: token
        }
      }),
      invalidatesTags: ['profile'] // Помечаем, что после этого мутационного запроса данные профиля пользователя устарели
    }),

    changePassword: builder.mutation<void, { newPassword: string, token: string }>({
      query: ({newPassword, token}) => ({
        url: `/account/password`,
        method: 'PATCH',
        body: {password: newPassword},
        headers: {
          Authorization: token
        }
      })
    })
  })
})

export const {
  useLazyFetchUserQuery, // Хук для ленивого запроса пользователя по токену
  useFetchUserQuery, // Хук для запроса пользователя по токену
  useRegisterUserMutation, // Хук для регистрации нового пользователя
  useUpdateUserMutation, // Хук для обновления данных пользователя
  useChangePasswordMutation // Хук для изменения пароля пользователя
} = accountApi;
