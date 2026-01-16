export interface UseCase<T, E> {
  execute(params: T): Promise<E> | void;
}
