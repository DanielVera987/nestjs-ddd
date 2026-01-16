import { Controller, Get } from '@nestjs/common';
import { Inject } from '../../../../shared/infrastructure/DI';
import Types from '../../../Types';
import type { UseCase } from '../../../../shared/domain/useCases/UseCase';
import { PaymentPrimitive } from '../../../domain/Payment';
import Context from '../../../../shared/enums/Context';

@Controller(Context.Payment)
export class GetPaymentController {
  constructor(
    @Inject(Types.GetPaymentUseCase)
    private readonly getPaymentUseCase: UseCase<null, PaymentPrimitive>,
  ) {}

  @Get()
  async run() {
    return await this.getPaymentUseCase.execute(null);
  }
}
