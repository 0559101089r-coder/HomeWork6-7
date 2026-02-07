import {create} from 'zustand';
import {persist, devtools} from 'zustand/middleware';
import {immer} from 'zustand/middleware/immer';
import axios from 'axios';

export const authStore = create(
  devtools(
    persist(
      immer((set) => ({
        token: '',
        authFunc: async (email, password) => {
          try {
            const { data } = await axios.post(
              'https://reqres.in/api/login',
              { email, password },
              {
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': 'reqres_ddc1cf4bd1c344338e95bd13a754a9e1'

                }
              }
            );

            set((state) => {
              state.token = data.token;
            });

            console.log('Успешный вход! Токен:', data.token);
          } catch (err) {
            console.error("ОШИБКА:", err.response?.data || err.message);
          }
        },
      })),
      { name: 'auth-storage' } 
    )
  )
);