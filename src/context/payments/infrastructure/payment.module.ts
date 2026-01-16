import { Module } from '@nestjs/common';
import { CreatePaymentController } from './HttpApi/createPayment/CreatePaymentController';
import { CreatePaymentUseCase } from '../application/create/CreatePaymentUseCase';
import { InMemoryPaymentRepository } from './repositories/InMemoryPaymentRepository';
import Types from '../Types';
import { GetPaymentController } from './HttpApi/getPayment/GetPaymentController';
import { GetPaymentUseCase } from '../application/query/GetPaymentUseCase';

@Module({
  controllers: [CreatePaymentController, GetPaymentController],
  providers: [
    CreatePaymentUseCase,
    GetPaymentUseCase,
    InMemoryPaymentRepository,
    {
      provide: Types.PaymentRepository,
      useExisting: InMemoryPaymentRepository,
    },
    {
      provide: Types.CreatePaymentUseCase,
      useExisting: CreatePaymentUseCase,
    },
    {
      provide: Types.GetPaymentUseCase,
      useExisting: GetPaymentUseCase,
    },
  ],
})
export class PaymentModule {}
