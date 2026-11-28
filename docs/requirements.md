# Parking Lot Requirements

## Functional requirements

1. Show parking availability.
2. Handle vehicle entry.
3. Allocate an empty parking spot.
4. Issue a parking ticket.
5. Handle vehicle exit.
6. Calculate the parking fee.
7. Process payment.
8. Release the parking spot after successful payment.

## Scope confirmed so far

- The parking lot has one floor.
- The floor has multiple parking spots.
- Only cars are supported.
- Parking spots have three types: MINI, COMPACT, and LARGE.
- Spot size and base fare vary by spot type.

## Open questions

These details are intentionally not assumed yet:

- Exact size/unit and numeric values for each spot type.
- Which car dimensions or category fit each spot type.
- Whether fare is a flat base fare or depends on parking duration.
- Whether the driver or an attendant operates the system.
- Whether payment methods need to be modelled separately.
