import {createFeatureSelector, createSelector} from '@ngrx/store';
import {UserInterface} from '../../interfaces/user-interface';

export const userSelector = createFeatureSelector<UserInterface[]>("users")
export const userReversSelector = createSelector(
  userSelector,
  state => state.length
)
