import { ApplicationStatus } from '../../../../domain/value-objects/ApplicationStatus';
export declare class TradeLicenseEntity {
    id: string;
    status: ApplicationStatus;
    applicantId: string;
    applicantName: string;
    documents: string[];
    sequenceOrder: number;
    submittedAt: Date;
    reviewedAt: Date;
    approvedAt: Date;
}
