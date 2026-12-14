export class SubmitApplicationCommand {
  constructor(
    public readonly applicationId: string,
    public readonly _applicantId: string,
    public readonly applicantName: string,
    public readonly documents: string[]
  ) {}
}
