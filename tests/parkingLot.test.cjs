const test = require("node:test");
const assert = require("node:assert/strict");

const {
  InMemoryParkingSpotRepository,
  InMemoryParkingTicketRepository,
  InMemoryPaymentRepository,
  ParkingLotService,
  PaymentService,
  ParkingSpot,
  SpotType,
  Vehicle,
  PaymentStatus,
} = require("../dist");

function createSystem() {
  const spotRepository = new InMemoryParkingSpotRepository();
  const ticketRepository = new InMemoryParkingTicketRepository();
  const paymentRepository = new InMemoryPaymentRepository();

  spotRepository.save(new ParkingSpot("S-1", SpotType.MINI, 10, 50));
  spotRepository.save(new ParkingSpot("S-2", SpotType.COMPACT, 20, 80));

  const paymentService = new PaymentService(paymentRepository);
  const parkingLotService = new ParkingLotService(
    spotRepository,
    ticketRepository,
    paymentService,
  );

  return { spotRepository, parkingLotService };
}

test("shows availability before and after parking", () => {
  const { parkingLotService } = createSystem();

  assert.deepEqual(parkingLotService.showAvailability(), {
    totalSpots: 2,
    availableSpots: 2,
    occupiedSpots: 0,
  });

  parkingLotService.parkCar(new Vehicle("V-1", "UP32AB1234"));

  assert.deepEqual(parkingLotService.showAvailability(), {
    totalSpots: 2,
    availableSpots: 1,
    occupiedSpots: 1,
  });
});

test("charges the fixed base fare and releases the spot on exit", () => {
  const { parkingLotService, spotRepository } = createSystem();
  const vehicle = new Vehicle("V-1", "UP32AB1234");

  const ticket = parkingLotService.parkCar(vehicle);
  const result = parkingLotService.exitCar(ticket.ticketId);

  assert.equal(result.payment.amount, 50);
  assert.equal(result.payment.status, PaymentStatus.SUCCESS);
  assert.ok(result.ticket.exitTime instanceof Date);
  assert.equal(spotRepository.findById("S-1").isAvailable, true);
});

test("does not allow the same vehicle to park twice at once", () => {
  const { parkingLotService } = createSystem();
  const vehicle = new Vehicle("V-1", "UP32AB1234");

  parkingLotService.parkCar(vehicle);

  assert.throws(
    () => parkingLotService.parkCar(vehicle),
    /already has an active parking ticket/,
  );
});

test("rejects exit for an unknown ticket", () => {
  const { parkingLotService } = createSystem();

  assert.throws(
    () => parkingLotService.exitCar("missing-ticket"),
    /Parking ticket not found/,
  );
});
