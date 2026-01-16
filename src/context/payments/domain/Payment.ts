import { NumberValueObject as NumberVO } from '../../shared/domain/valueObjects/NumberValueObject';

export interface PaymentPrimitive {
  id: number | null;
  amount: number;
  customerId: number;
}

export class Payment {
  readonly id?: NumberVO | null;
  readonly amount: NumberVO;
  readonly customerId: NumberVO;

  constructor(id: number | null, amount: number, customerId: number) {
    this.id = id ? new NumberVO(id) : null;
    this.amount = new NumberVO(amount);
    this.customerId = new NumberVO(customerId);
  }

  static create(id: number | null, amount: number, customerId: number) {
    return new Payment(id, amount, customerId);
  }

  toPrimitive(): PaymentPrimitive {
    return {
      id: this.id?.value ?? null,
      amount: this.amount.value,
      customerId: this.customerId.value,
    };
  }
}
