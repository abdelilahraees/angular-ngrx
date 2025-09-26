import {createAction, createActionGroup, props} from '@ngrx/store';
import {UserInterface} from '../../interfaces/user-interface';

export const userAction = createActionGroup({
  source: "User",
  events: {
    addUser: props<{ user: UserInterface }>(),
    removeUser: props<{ id: number }>(),
  }
})
