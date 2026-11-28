import { ParkingTicket } from "../entities/ParkingTicket";

export interface ParkingTicketRepository {
  findById(id: string): ParkingTicket | undefined;
  findActiveByVehicleId(vehicleId: string): ParkingTicket | undefined;
  save(ticket: ParkingTicket): void;
}
