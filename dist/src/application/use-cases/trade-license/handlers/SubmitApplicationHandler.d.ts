import { SubmitApplicationCommand } from '../commands/SubmitApplicationCommand';
import { ITradeLicenseRepository } from '../../../../domain/repositories/ITradeLicenseRepository';
export declare class SubmitApplicationHandler {
    private readonly repository;
    constructor(repository: ITradeLicenseRepository);
    execute(command: SubmitApplicationCommand): Promise<void>;
}
