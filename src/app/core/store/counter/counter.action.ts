import {createAction, createActionGroup, emptyProps, props} from '@ngrx/store';

// export const increment=createAction("increment")
// export const decrement=createAction("decrement")
// export const reset=createAction("reset",props<{k:number}>)
export const counterActions = createActionGroup({
  source: 'Counter',
  events: {
    Increment: emptyProps(),
    Decrement: emptyProps(),
    Reset: emptyProps(),
    'add user': emptyProps(),
    Set: props<{ value: number }>(),
  },
});
