import { UseCase } from '../../../shared/domain/useCases/UseCase';
import { PaymentPrimitive } from '../../domain/Payment';
import { Injectable, Inject } from '../../../shared/infrastructure/DI';
import Types from '../../Types';
import type { PaymentRepository } from '../../domain/repositories/PaymentRepository';

@Injectable()
export class GetPaymentUseCase implements UseCase<null, PaymentPrimitive[]> {
  constructor(
    @Inject(Types.PaymentRepository)
    private readonly paymentRepository: PaymentRepository,
  ) {}

  async execute(params = null): Promise<PaymentPrimitive[]> {
    const payments = await this.paymentRepository.getAll();

    return payments as PaymentPrimitive[];
  }
}
