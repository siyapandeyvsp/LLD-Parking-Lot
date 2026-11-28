import { ParkingAvailabilityDTO } from "../dtos/ParkingAvailabilityDTO";
import { ParkingTicketDTO } from "../dtos/ParkingTicketDTO";
import { ParkingSpot } from "../entities/ParkingSpot";
import { ParkingTicket } from "../entities/ParkingTicket";
import { Vehicle } from "../entities/Vehicle";
import { ParkingSpotRepository } from "../repositories/ParkingSpotRepository";
import { ParkingTicketRepository } from "../repositories/ParkingTicketRepository";
import { PaymentService } from "./PaymentService";

export class ParkingLotService {
  private nextTicketNumber = 1;

  constructor(
    private readonly spotRepository: ParkingSpotRepository,
    private readonly ticketRepository: ParkingTicketRepository,
    private readonly paymentService: PaymentService,
  ) {}

  showAvailability(): ParkingAvailabilityDTO {
    const spots = this.spotRepository.findAll();
    const availableSpots = spots.filter((spot) => spot.isAvailable).length;

    return {
      totalSpots: spots.length,
      availableSpots,
      occupiedSpots: spots.length - availableSpots,
    };
  }

  parkCar(vehicle: Vehicle): ParkingTicketDTO {
    if (this.ticketRepository.findActiveByVehicleId(vehicle.id)) {
      throw new Error("This vehicle already has an active parking ticket");
    }

    // Selection policy for the first version: choose the first available spot.
    // Spot-size compatibility rules have not yet been defined.
    const spot = this.spotRepository.findAvailable()[0];
    if (!spot) throw new Error("No parking spots are currently available");

    spot.assignToVehicle(vehicle);
    this.spotRepository.save(spot);

    const ticket = new ParkingTicket(
      `TICKET-${this.nextTicketNumber++}`,
      vehicle,
      spot,
    );
    this.ticketRepository.save(ticket);

    return this.toTicketDTO(ticket);
  }

  exitCar(ticketId: string): { ticket: ParkingTicketDTO; payment: ReturnType<PaymentService["pay"]> } {
    const ticket = this.ticketRepository.findById(ticketId);
    if (!ticket) throw new Error("Parking ticket not found");
    if (!ticket.isActive) throw new Error("Parking ticket is already closed");

    const amount = this.paymentService.calculateFare(ticket.parkingSpot.baseFare);
    const payment = this.paymentService.pay(ticket.id, amount);

    // Release the spot only after the payment service reports success.
    ticket.parkingSpot.freeSpot();
    ticket.close(payment.paymentId);
    this.spotRepository.save(ticket.parkingSpot);
    this.ticketRepository.save(ticket);

    return { ticket: this.toTicketDTO(ticket), payment };
  }

  private toTicketDTO(ticket: ParkingTicket): ParkingTicketDTO {
    return {
      ticketId: ticket.id,
      vehicleId: ticket.vehicle.id,
      registrationNumber: ticket.vehicle.registrationNumber,
      parkingSpotId: ticket.parkingSpot.id,
      spotType: ticket.parkingSpot.spotType,
      entryTime: ticket.entryTime,
      exitTime: ticket.exitTime,
    };
  }
}
