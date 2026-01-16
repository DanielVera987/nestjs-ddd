import { UseCase } from '../../../shared/domain/useCases/UseCase';
import { Payment, PaymentPrimitive } from '../../domain/Payment';
import type { PaymentRepository } from '../../domain/repositories/PaymentRepository';
import { Injectable, Inject } from '../../../shared/infrastructure/DI';
import Types from '../../Types';

export type PaymentParams = {
  amount: number;
  customerId: number;
};

@Injectable()
export class CreatePaymentUseCase implements UseCase<
  PaymentParams,
  PaymentPrimitive
> {
  constructor(
    @Inject(Types.PaymentRepository)
    private readonly paymentRepository: PaymentRepository,
  ) {}

  async execute(params: PaymentParams): Promise<PaymentPrimitive> {
    try {
      const { amount, customerId } = params;
      const payment = Payment.create(null, amount, customerId);

      const record = (await this.paymentRepository.create(payment)) as Payment;

      return {
        ...record.toPrimitive(),
      };
    } catch (error) {
      throw Error('ERROR USE CASE - ' + error);
    }
  }
}
