import { ITradeLicenseRepository } from '../../../domain/repositories/ITradeLicenseRepository';
import { TradeLicenseApplication } from '../../../domain/aggregate-roots/TradeLicenseApplication';
export declare class InMemoryTradeLicenseRepository implements ITradeLicenseRepository {
    private readonly storage;
    save(application: TradeLicenseApplication): Promise<void>;
    findById(id: string): Promise<TradeLicenseApplication | null>;
}
