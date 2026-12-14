export declare class SubmitApplicationCommand {
    readonly applicationId: string;
    readonly _applicantId: string;
    readonly applicantName: string;
    readonly documents: string[];
    constructor(applicationId: string, _applicantId: string, applicantName: string, documents: string[]);
}
