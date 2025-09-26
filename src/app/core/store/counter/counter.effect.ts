import {createEffect, Actions, ofType} from '@ngrx/effects';
import {counterActions} from './counter.action';
import {inject, Injectable} from '@angular/core';
import {exhaustMap, Observable, tap} from 'rxjs';

@Injectable()
export class CounterEffect {
  action$ = inject(Actions)
  counterEffect$ = createEffect(() => this.action$.pipe(
      ofType(counterActions.increment, counterActions.reset),
      exhaustMap(() => {
        return new Observable()
      })
    ), {
      dispatch: false
    }
  )

}
