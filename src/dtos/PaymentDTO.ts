import { PaymentStatus } from "../enums/PaymentStatus";

export interface PaymentDTO {
  paymentId: string;
  ticketId: string;
  amount: number;
  status: PaymentStatus;
}
