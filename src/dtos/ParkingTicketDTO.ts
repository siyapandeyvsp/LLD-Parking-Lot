export interface ParkingTicketDTO {
  ticketId: string;
  vehicleId: string;
  registrationNumber: string;
  parkingSpotId: string;
  spotType: string;
  entryTime: Date;
  exitTime: Date | null;
}
