import { ParkingSpot } from "../entities/ParkingSpot";

export interface ParkingSpotRepository {
  findAll(): ParkingSpot[];
  findAvailable(): ParkingSpot[];
  findById(id: string): ParkingSpot | undefined;
  save(spot: ParkingSpot): void;
}
