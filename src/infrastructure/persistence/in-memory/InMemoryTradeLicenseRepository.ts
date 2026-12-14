import { ITradeLicenseRepository } from '../../../domain/repositories/ITradeLicenseRepository';
import { TradeLicenseApplication } from '../../../domain/aggregate-roots/TradeLicenseApplication';
import { Injectable } from '@nestjs/common';

@Injectable()
export class InMemoryTradeLicenseRepository implements ITradeLicenseRepository {
  private readonly storage: Map<string, TradeLicenseApplication> = new Map();

  async save(application: TradeLicenseApplication): Promise<void> {
    this.storage.set(application.id, application);
  }

  async findById(id: string): Promise<TradeLicenseApplication | null> {
    const app = this.storage.get(id);
    return app || null;
  }
}
