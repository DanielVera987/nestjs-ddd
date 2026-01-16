import { PaymentRepository } from '../../domain/repositories/PaymentRepository';
import { Payment, PaymentPrimitive } from '../../domain/Payment';
import { Injectable } from '../../../shared/infrastructure/DI';

@Injectable()
export class InMemoryPaymentRepository implements PaymentRepository {
  readonly payment: PaymentPrimitive[] = [];

  async getAll(): Promise<PaymentPrimitive[]> {
    return Promise.resolve(this.payment);
  }

  async getById(id: number): Promise<Payment | null> {
    const payment = await Promise.resolve(
      this.payment.find((pay) => pay.id == id),
    );

    return payment
      ? Payment.create(payment.id, payment.amount, payment.customerId)
      : null;
  }

  async create(payment: Payment): Promise<Payment> {
    const id = this.payment.length + 1;
    const record = { ...payment.toPrimitive(), id };

    await Promise.resolve(this.payment.push(record));

    return Payment.create(record.id, record.amount, record.customerId);
  }
}
