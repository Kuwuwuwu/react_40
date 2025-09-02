import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './rootReducer';
import { useAppDispatch, useAppSelector } from '../store/hooks';


export const store = configureStore({
  reducer: rootReducer,
});

// Типи для використання в компонентах
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

