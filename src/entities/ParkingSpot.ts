import { SpotType } from "../enums/SpotType";
import { Vehicle } from "./Vehicle";

export class ParkingSpot {
  private parkedVehicle: Vehicle | null = null;

  constructor(
    public readonly id: string,
    public readonly spotType: SpotType,
    public readonly size: number,
    public readonly baseFare: number,
  ) {
    if (!id.trim()) throw new Error("Parking spot id is required");
    if (size <= 0) throw new Error("Spot size must be greater than zero");
    if (baseFare < 0) throw new Error("Base fare cannot be negative");
  }

  get vehicle(): Vehicle | null {
    return this.parkedVehicle;
  }

  get isAvailable(): boolean {
    return this.parkedVehicle === null;
  }

  assignToVehicle(vehicle: Vehicle): void {
    if (!this.isAvailable) {
      throw new Error(`Parking spot ${this.id} is already occupied`);
    }
    this.parkedVehicle = vehicle;
  }

  freeSpot(): void {
    if (this.isAvailable) {
      throw new Error(`Parking spot ${this.id} is already empty`);
    }
    this.parkedVehicle = null;
  }
}
