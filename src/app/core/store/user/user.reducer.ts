import {createReducer, on} from '@ngrx/store';
import {UserInterface} from '../../interfaces/user-interface';
import {userAction} from './user.action';


const users: UserInterface[] = []
export const userReducer = createReducer(users,

  on(userAction.addUser, (state, action) => {
    return [...state, action.user]
  })
)
