import {Todo} from './todo';

export interface TodoState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
}
