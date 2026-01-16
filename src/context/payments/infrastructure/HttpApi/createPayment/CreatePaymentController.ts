import { Body, Controller, Post } from '@nestjs/common';
import type { UseCase } from '../../../../shared/domain/useCases/UseCase';
import { PaymentParams } from '../../../application/create/CreatePaymentUseCase';
import { PaymentPrimitive } from '../../../domain/Payment';
import { CreatePaymentHttpDTO } from './CreatePaymentHttpDTO';
import { Inject } from '../../../../shared/infrastructure/DI';
import Types from '../../../Types';
import Context from '../../../../shared/enums/Context';

@Controller(Context.Payment)
export class CreatePaymentController {
  constructor(
    @Inject(Types.CreatePaymentUseCase)
    private readonly createPaymentUseCase: UseCase<
      PaymentParams,
      PaymentPrimitive
    >,
  ) {}

  @Post('')
  async run(@Body() createPaymentHttpDto: CreatePaymentHttpDTO) {
    return this.createPaymentUseCase.execute({
      amount: createPaymentHttpDto.amount,
      customerId: createPaymentHttpDto.customerId,
    });
  }
}
