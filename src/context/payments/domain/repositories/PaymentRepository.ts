import { Payment } from '../Payment';

export interface PaymentRepository {
  getAll(): Promise<object | void>;
  getById(id: number): Promise<object | null | void>;
  create(payment: Payment): Promise<object | void>;
}
