import { Payment } from "../entities/Payment";

export interface PaymentRepository {
  findById(id: string): Payment | undefined;
  save(payment: Payment): void;
}
