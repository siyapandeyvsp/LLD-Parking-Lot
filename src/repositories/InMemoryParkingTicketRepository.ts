import { ParkingTicket } from "../entities/ParkingTicket";
import { ParkingTicketRepository } from "./ParkingTicketRepository";

export class InMemoryParkingTicketRepository implements ParkingTicketRepository {
  private readonly tickets = new Map<string, ParkingTicket>();

  findById(id: string): ParkingTicket | undefined {
    return this.tickets.get(id);
  }

  findActiveByVehicleId(vehicleId: string): ParkingTicket | undefined {
    return [...this.tickets.values()].find(
      (ticket) => ticket.vehicle.id === vehicleId && ticket.isActive,
    );
  }

  save(ticket: ParkingTicket): void {
    this.tickets.set(ticket.id, ticket);
  }
}
