export class Vehicle {
  constructor(
    public readonly id: string,
    public readonly registrationNumber: string,
  ) {
    if (!id.trim()) throw new Error("Vehicle id is required");
    if (!registrationNumber.trim()) {
      throw new Error("Vehicle registration number is required");
    }
  }
}
