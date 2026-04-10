/**
 * Typed Redux hooks to avoid importing RootState and AppDispatch throughout the app.
 */
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

/** Typed dispatch hook — always prefer this over plain `useDispatch`. */
export const useAppDispatch = () => useDispatch<AppDispatch>();

/** Typed selector hook — always prefer this over plain `useSelector`. */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
