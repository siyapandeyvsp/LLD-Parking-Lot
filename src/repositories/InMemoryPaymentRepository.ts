import { Payment } from "../entities/Payment";
import { PaymentRepository } from "./PaymentRepository";

export class InMemoryPaymentRepository implements PaymentRepository {
  private readonly payments = new Map<string, Payment>();

  findById(id: string): Payment | undefined {
    return this.payments.get(id);
  }

  save(payment: Payment): void {
    this.payments.set(payment.id, payment);
  }
}
