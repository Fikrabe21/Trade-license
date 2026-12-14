import { ApplicationStatus } from '../value-objects/ApplicationStatus';

export class TradeLicenseApplication {
  private _applicantName: string;
  private _id: string;
  private _status: ApplicationStatus;
  private _applicantId: string;
  private _documents: string[];
  private _sequenceOrder: number;
  private _submittedAt?: Date;
  private _reviewedAt?: Date;
  private _approvedAt?: Date;

  private constructor(name: string, id: string, applicantId: string) {
    this._applicantName = name;
    this._id = id;
    this._applicantId = applicantId;
    this._status = ApplicationStatus.Pending;
    this._documents = [];
    this._sequenceOrder = 1;
  }

  public static createNew(id: string, applicantId: string, _name: string): TradeLicenseApplication {
    return new TradeLicenseApplication(_name, id, applicantId);
  }
  public get applicantName(): string { return this._applicantName; }
  public get id(): string { return this._id; }
  public get applicantId(): string { return this._applicantId; }
  public get status(): ApplicationStatus { return this._status; }
  public get sequenceOrder(): number { return this._sequenceOrder; }
  public get documents(): string[] { return [...this._documents]; }
  public get submittedAt(): Date | undefined { return this._submittedAt; }
  public get reviewedAt(): Date | undefined { return this._reviewedAt; }
  public get approvedAt(): Date | undefined { return this._approvedAt; }

  public static reconstitute(
    id: string,
    applicantId: string,
    applicantName: string,
    status: ApplicationStatus,
    documents: string[],
    sequenceOrder: number,
    submittedAt?: Date,
    reviewedAt?: Date,
    approvedAt?: Date
  ): TradeLicenseApplication {
    const app = new TradeLicenseApplication(applicantName, id, applicantId);
    app._status = status;
    app._documents = [...documents];
    app._sequenceOrder = sequenceOrder;
    app._submittedAt = submittedAt;
    app._reviewedAt = reviewedAt;
    app._approvedAt = approvedAt;
    return app;
  }

  public attachDocuments(docs: string[]): void {
    if (this._status !== ApplicationStatus.Pending && this._status !== ApplicationStatus.Adjusting) {
      throw new Error("Cannot attach documents unless pending or adjusting.");
    }
    this._documents.push(...docs);
  }

  public submit(): void {
    if (this._status !== ApplicationStatus.Pending && this._status !== ApplicationStatus.Adjusting) {
      throw new Error(`Cannot submit application in ${this._status} status.`);
    }
    this._status = ApplicationStatus.Pending;
    this._sequenceOrder = 2;
    this._submittedAt = new Date();
  }

  public cancel(): void {

    this._status = ApplicationStatus.Rejected;
  }

  public accept(): void {
    if (this._status !== ApplicationStatus.Pending) {
      throw new Error("Only pending applications can be accepted by a reviewer.");
    }
    this._status = ApplicationStatus.Reviewed;
    this._sequenceOrder = 3;
    this._reviewedAt = new Date();
  }

  public reject(): void {
    if (this._status !== ApplicationStatus.Pending) {
      throw new Error("Only pending applications can be rejected by a reviewer.");
    }
    this._status = ApplicationStatus.Rejected;
  }

  public adjust(): void {
    if (this._status !== ApplicationStatus.Pending) {
      throw new Error("Only pending applications can be sent for adjustment.");
    }
    this._status = ApplicationStatus.Adjusting;
    this._sequenceOrder = 1;
  }

  public approve(): void {
    if (this._status !== ApplicationStatus.Reviewed) {
      throw new Error("Only reviewed applications can be approved.");
    }
    this._status = ApplicationStatus.Approved;
    this._sequenceOrder = 4;
    this._approvedAt = new Date();
  }

  public finalReject(): void {
    if (this._status !== ApplicationStatus.Reviewed) {
      throw new Error("Only reviewed applications can be rejected by an approver.");
    }
    this._status = ApplicationStatus.Rejected;
  }

  public reread(): void {
    if (this._status !== ApplicationStatus.Reviewed) {
      throw new Error("Only reviewed applications can be rereviewed.");
    }
    this._status = ApplicationStatus.Pending;
    this._sequenceOrder = 2;
  }
}
