import {createReducer, on} from '@ngrx/store';
import {counterActions} from './counter.action';

export const counterReduce = createReducer(0,
  on(counterActions.increment, (state) => state + 1),
  on(counterActions.decrement, (state) => state - 1),
  on(counterActions.reset, (state) => 0),
  on(counterActions.addUser, (state) => 0),
  on(counterActions.set, (state,newValue) => newValue.value),
)
