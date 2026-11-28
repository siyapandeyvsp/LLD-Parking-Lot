# Use Case Diagram

This is the first UML view, before the class diagram.

The required use cases come from the agreed functional requirements. The external actor's exact role is **not decided yet**, so the diagram labels it as "External user (role TBD)" rather than assuming Driver or Parking Attendant.

```mermaid
flowchart LR
    actor[External user<br/>(role TBD)]
    subgraph ParkingLotSystem[Parking Lot System]
      availability((Show availability))
      entry((Vehicle entry))
      allocation((Allocate empty spot))
      ticket((Issue ticket))
      exit((Vehicle exit))
      fee((Calculate fee))
      payment((Process payment))
      release((Release spot))
    end

    actor --- availability
    actor --- entry
    actor --- exit
    entry -.-> allocation
    entry -.-> ticket
    exit -.-> fee
    exit -.-> payment
    payment -.-> release
```

## Notes

- The dashed relationships show the expected sequence/dependency in the workflow; they are not intended to claim UML `include` or `extend` semantics.
- The actor's role and whether entry/exit are performed by a driver, attendant, or another system will be confirmed before refining this diagram.
