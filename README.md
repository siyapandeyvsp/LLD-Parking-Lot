# Parking Lot — Low-Level Design

A step-by-step Parking Lot LLD project in **TypeScript**, built as a learning exercise.

The project separates domain entities, DTOs, repositories, and services. The structure takes inspiration from [amazon-SystemDesignCohort14](https://github.com/arungoel123456/amazon-SystemDesignCohort14), while the implementation and domain model are written specifically for this Parking Lot problem.

## Current scope

- One parking floor
- Multiple parking spots
- Cars only
- MINI, COMPACT, and LARGE spot types
- Each spot type has its own size and base fare
- Show availability
- Vehicle entry, spot allocation, and ticket issuance
- Vehicle exit, fare calculation, payment, and spot release

## Project status

This repository is being built incrementally. Requirements and design decisions are documented before implementation so that each design choice can be understood and reviewed.

## Planned structure

```text
docs/       Requirements, assumptions, UML diagrams, design decisions
src/
  entities/
  enums/
  dtos/
  repositories/
  services/
tests/
```

## Learning approach

1. Define requirements and assumptions.
2. Draw the use case diagram.
3. Identify entities and prepare the class diagram.
4. Define DTOs, repositories, and services.
5. Implement the parking flow.
6. Add tests and explain design decisions.

## Technology

- TypeScript
- Node.js
- npm

## Run locally

```bash
npm install
npm test
```

`npm test` compiles the TypeScript source and runs the tests in `tests/`.

## Current implementation notes

- Repositories are in-memory implementations. Data is not persisted after the process stops.
- Payment is simulated and always succeeds in this first version.
- The first available spot is selected. Spot-size compatibility and preferred allocation order are still open design decisions.
- The fixed fee is the allocated spot's `baseFare`; parking duration is not part of the calculation.
