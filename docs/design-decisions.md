# Design Decisions

## Fixed parking fee

**Decision:** The parking fee is a fixed amount determined by the allocated parking spot's `baseFare`.

- Parking duration does not affect the fee.
- The fee is read from the exact spot allocated to the vehicle.
- The `PaymentService` coordinates payment; it does not decide the spot's base fare.
- The spot is released only after payment succeeds.

## Initial allocation behaviour

The first implementation selects the first available spot returned by the repository. This is a simple initial policy, not a confirmed requirement about spot-size preference. A smarter compatibility/selection policy can be added after its rules are agreed.

## Payment implementation

Payment is simulated in memory for this learning project. It does not contact a bank, UPI provider, or payment gateway.
