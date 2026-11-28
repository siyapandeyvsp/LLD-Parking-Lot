import { ParkingSpot } from "../entities/ParkingSpot";
import { ParkingSpotRepository } from "./ParkingSpotRepository";

export class InMemoryParkingSpotRepository implements ParkingSpotRepository {
  private readonly spots = new Map<string, ParkingSpot>();

  findAll(): ParkingSpot[] {
    return [...this.spots.values()];
  }

  findAvailable(): ParkingSpot[] {
    return this.findAll().filter((spot) => spot.isAvailable);
  }

  findById(id: string): ParkingSpot | undefined {
    return this.spots.get(id);
  }

  save(spot: ParkingSpot): void {
    this.spots.set(spot.id, spot);
  }
}
