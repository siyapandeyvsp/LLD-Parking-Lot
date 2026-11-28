# Parking Flow

## Vehicle entry

1. The caller creates or supplies a `Vehicle`.
2. `ParkingLotService.parkCar()` checks whether that vehicle already has an active ticket.
3. It asks `ParkingSpotRepository` for available spots.
4. The first available spot is assigned to the vehicle.
5. A `ParkingTicket` is created and saved.
6. A ticket DTO is returned to the caller.

## Vehicle exit

1. The caller supplies the ticket ID.
2. `ParkingLotService.exitCar()` finds the ticket and checks that it is active.
3. `PaymentService.calculateFare()` returns the spot's fixed `baseFare`.
4. `PaymentService.pay()` simulates a successful payment and saves a payment record.
5. The ticket is closed and its parking spot is released.
6. The updated ticket and payment DTO are returned.

## Important learning note

This is an initial in-memory implementation. Real payment integration, persistent storage, payment failure handling, concurrent spot allocation, and vehicle-to-spot size compatibility are not implemented yet. They should be designed deliberately rather than silently assumed.
