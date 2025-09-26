import {Injectable} from '@angular/core';
import {UserInterface} from '../interfaces/user-interface';
import {throttle} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  users: UserInterface[] = [
    {
      id: 1,
      name: "abdelilah"
    }
  ]

  addUser(user: UserInterface) {
    this.users.push(user)
  }


}
