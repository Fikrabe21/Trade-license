import { SubmitApplicationHandler } from '../../../application/use-cases/trade-license/handlers/SubmitApplicationHandler';
import { ITradeLicenseRepository } from '../../../domain/repositories/ITradeLicenseRepository';
import { ApplicationStatus } from '../../../domain/value-objects/ApplicationStatus';
export declare class TradeLicenseController {
    private readonly submitApplicationHandler;
    private readonly repository;
    constructor(submitApplicationHandler: SubmitApplicationHandler, repository: ITradeLicenseRepository);
    submitApplication(body: {
        applicationId: string;
        applicantId: string;
        applicantName: string;
    }, files: Express.Multer.File[]): Promise<{
        status: ApplicationStatus;
        sequenceOrder: number;
        submittedAt: Date;
        documents: string[];
    }>;
    reviewAccept(id: string): Promise<{
        status: ApplicationStatus;
        sequenceOrder: number;
        reviewedAt: Date;
    }>;
    reviewReject(id: string): Promise<{
        status: ApplicationStatus;
        sequenceOrder: number;
    }>;
    approve(id: string): Promise<{
        status: ApplicationStatus;
        sequenceOrder: number;
        approvedAt: Date;
    }>;
    approveReject(id: string): Promise<{
        status: ApplicationStatus;
        sequenceOrder: number;
    }>;
}
