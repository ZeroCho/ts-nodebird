import { useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import type { IReducerState } from '../reducers';

export const useAppSelector: TypedUseSelectorHook<IReducerState> = useSelector;
