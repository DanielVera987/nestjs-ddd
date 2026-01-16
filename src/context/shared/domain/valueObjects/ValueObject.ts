type Primitives = string | number | boolean | Date;

export abstract class ValueObject<T extends Primitives> {
  readonly value: T;

  constructor(value: T) {
    this.value = value;
    this.ensureValueIsDefinied(value);
  }

  ensureValueIsDefinied(value: T) {
    if (value == null || value == undefined) {
      throw new Error('Value must be defined');
    }
  }

  toString(): string {
    return this.value.toString();
  }
}
