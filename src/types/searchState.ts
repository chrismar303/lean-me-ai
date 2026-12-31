import type {Meal} from './meal'

export type SearchState =
  | {status: 'idle'}
  | {status: 'loading'}
  | {status: 'success'; meals: Meal[]}
  | {status: 'error'; message: string}
