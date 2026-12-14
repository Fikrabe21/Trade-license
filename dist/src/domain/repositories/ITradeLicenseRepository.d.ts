import { TradeLicenseApplication } from '../aggregate-roots/TradeLicenseApplication';
export interface ITradeLicenseRepository {
    save(application: TradeLicenseApplication): Promise<void>;
    findById(id: string): Promise<TradeLicenseApplication | null>;
}
