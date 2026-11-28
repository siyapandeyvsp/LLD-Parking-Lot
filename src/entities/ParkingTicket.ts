import { Vehicle } from "./Vehicle";
import { ParkingSpot } from "./ParkingSpot";

export class ParkingTicket {
  public readonly entryTime: Date;
  private _exitTime: Date | null = null;
  private _paymentId: string | null = null;

  constructor(
    public readonly id: string,
    public readonly vehicle: Vehicle,
    public readonly parkingSpot: ParkingSpot,
  ) {
    this.entryTime = new Date();
  }

  get exitTime(): Date | null {
    return this._exitTime;
  }

  get paymentId(): string | null {
    return this._paymentId;
  }

  get isActive(): boolean {
    return this._exitTime === null;
  }

  close(paymentId: string, exitTime: Date = new Date()): void {
    if (!this.isActive) {
      throw new Error("This parking ticket is already closed");
    }
    this._paymentId = paymentId;
    this._exitTime = exitTime;
  }
}
