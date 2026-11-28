import { PaymentStatus } from "../enums/PaymentStatus";

export class Payment {
  public status: PaymentStatus = PaymentStatus.PENDING;
  public readonly createdAt: Date = new Date();

  constructor(
    public readonly id: string,
    public readonly ticketId: string,
    public readonly amount: number,
  ) {
    if (amount < 0) throw new Error("Payment amount cannot be negative");
  }

  markSuccessful(): void {
    if (this.status !== PaymentStatus.PENDING) {
      throw new Error("Only a pending payment can be completed");
    }
    this.status = PaymentStatus.SUCCESS;
  }

  markFailed(): void {
    if (this.status !== PaymentStatus.PENDING) {
      throw new Error("Only a pending payment can fail");
    }
    this.status = PaymentStatus.FAILED;
  }
}
