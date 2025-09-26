import {Component, inject, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {Action, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {AsyncPipe, NgForOf, NgIf} from '@angular/common';
import {counterActions} from './core/store/counter/counter.action';
import {counterSelect} from './core/store/counter/counter.select';
import {UserInterface} from './core/interfaces/user-interface';
import { userReversSelector, userSelector} from './core/store/user/user.selector';
import {userAction} from './core/store/user/user.action';
import {ProductComponent} from './features/product/product-component/product-component';
import {selectAllProducts, selectProductsLoading} from './core/store/product/product.selector';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe, ProductComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('untitled1');



  usersReversed$: Observable<any>

  counter$: Observable<any>
  users$: Observable<UserInterface[]>
  newId!: number

  constructor(private readonly store: Store) {
    this.usersReversed$ = this.store.select(userReversSelector)
    this.counter$ = this.store.select(counterSelect)
    this.users$ = this.store.select(userSelector)
  }


  increment() {
    this.store.dispatch(counterActions.increment())

  }

  decrement() {
    this.store.dispatch(counterActions.decrement())


  }

  reset() {
    this.store.dispatch(counterActions.reset())
  }


  set() {
    this.store.dispatch(counterActions.set({value: 9}))
  }


  addUser() {

    this.users$.subscribe(
      (res) => {
        this.newId = res.length + 1
      }
    )

    let user: UserInterface = {
      id: this.newId,
      name: "abdelilah"
    }
    this.store.dispatch(userAction.addUser({user}))
  }
}
