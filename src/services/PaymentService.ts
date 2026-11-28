import { Payment } from "../entities/Payment";
import { PaymentDTO } from "../dtos/PaymentDTO";
import { PaymentRepository } from "../repositories/PaymentRepository";

export class PaymentService {
  private nextPaymentNumber = 1;

  constructor(private readonly paymentRepository: PaymentRepository) {}

  calculateFare(baseFare: number): number {
    // Fixed pricing: parking duration is intentionally not used.
    if (baseFare < 0) throw new Error("Base fare cannot be negative");
    return baseFare;
  }

  pay(ticketId: string, amount: number): PaymentDTO {
    const payment = new Payment(
      `PAY-${this.nextPaymentNumber++}`,
      ticketId,
      amount,
    );

    // Simulated payment gateway: this learning project treats payment as successful.
    payment.markSuccessful();
    this.paymentRepository.save(payment);

    return {
      paymentId: payment.id,
      ticketId: payment.ticketId,
      amount: payment.amount,
      status: payment.status,
    };
  }
}
