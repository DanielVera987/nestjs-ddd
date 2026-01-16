import { IsNumber, IsNotEmpty } from 'class-validator';

/* eslint-disable @typescript-eslint/no-unsafe-call */
export class CreatePaymentHttpDTO {
  @IsNumber()
  @IsNotEmpty()
  amount: number;

  @IsNumber()
  customerId: number;
}
