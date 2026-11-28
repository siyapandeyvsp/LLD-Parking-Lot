# Initial Class Diagram

This is a **draft** based on the classes discussed so far. It will be refined after the use-case actors and fare rules are confirmed.

```mermaid
classDiagram
    class ParkingLot {
      -ParkingSpot[] parkingSpots
      +showAvailability()
      +parkCar()
      +exitCar()
    }

    class ParkingSpot {
      -string id
      -SpotType spotType
      -number size
      -number baseFare
      -Vehicle vehicle
      +assignToVehicle(vehicle)
      +freeSpot()
    }

    class Vehicle {
      -string id
      -string registrationNumber
    }

    class ParkingTicket {
      -string id
      -string vehicleId
      -string parkingSpotId
      -Date entryTime
      -Date exitTime
    }

    class Payment {
      -string id
      -number amount
      -PaymentStatus status
      +pay()
    }

    class SpotType {
      <<enumeration>>
      MINI
      COMPACT
      LARGE
    }

    ParkingLot "1" o-- "*" ParkingSpot : manages
    ParkingSpot "0..1" --> "1" Vehicle : occupied by
    ParkingTicket "*" --> "1" Vehicle : issued for
    ParkingTicket "*" --> "1" ParkingSpot : records
    ParkingTicket "1" --> "0..1" Payment : paid through
    ParkingSpot --> SpotType
```

## Design notes

- One `ParkingSpot` class with a `SpotType` enum is the starting point; separate spot subclasses are not needed unless their behaviour differs.
- The diagram shows the vehicle currently occupying a spot as an association. The implementation may derive availability from whether this association is empty, avoiding duplicated state such as both `isTaken` and `vehicle`.
- The exact fare policy is not settled. `baseFare` is shown on the spot because the agreed requirement ties it to spot type; the final calculation responsibility will be decided when pricing rules are defined.
- Service and repository classes are intentionally not included in this domain class diagram yet. They belong to the application/persistence design and can be added in a separate architecture view.
