import { Repository } from 'typeorm';
import { ITradeLicenseRepository } from '../../../../domain/repositories/ITradeLicenseRepository';
import { TradeLicenseApplication } from '../../../../domain/aggregate-roots/TradeLicenseApplication';
import { TradeLicenseEntity } from '../entities/TradeLicenseEntity';
export declare class TypeOrmTradeLicenseRepository implements ITradeLicenseRepository {
    private readonly ormRepository;
    constructor(ormRepository: Repository<TradeLicenseEntity>);
    save(application: TradeLicenseApplication): Promise<void>;
    findById(id: string): Promise<TradeLicenseApplication | null>;
}
