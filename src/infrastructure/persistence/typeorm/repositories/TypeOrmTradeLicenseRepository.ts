import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ITradeLicenseRepository } from '../../../../domain/repositories/ITradeLicenseRepository';
import { TradeLicenseApplication } from '../../../../domain/aggregate-roots/TradeLicenseApplication';
import { TradeLicenseEntity } from '../entities/TradeLicenseEntity';

@Injectable()
export class TypeOrmTradeLicenseRepository implements ITradeLicenseRepository {
  constructor(
    @InjectRepository(TradeLicenseEntity)
    private readonly ormRepository: Repository<TradeLicenseEntity>,
  ) {}

  async save(application: TradeLicenseApplication): Promise<void> {
    const entity = new TradeLicenseEntity();
    entity.id = application.id;
    entity.applicantId = application.applicantId;
    entity.applicantName = application.applicantName;
    entity.status = application.status;
    entity.documents = application.documents;
    entity.sequenceOrder = application.sequenceOrder;
    entity.submittedAt = application.submittedAt;
    entity.reviewedAt = application.reviewedAt;
    entity.approvedAt = application.approvedAt;

    await this.ormRepository.save(entity);
  }

  async findById(id: string): Promise<TradeLicenseApplication | null> {
    const entity = await this.ormRepository.findOne({ where: { id } });
    
    if (!entity) return null;

    return TradeLicenseApplication.reconstitute(
      entity.id,
      entity.applicantId,
      entity.applicantName,
      entity.status,
      entity.documents || [],
      entity.sequenceOrder,
      entity.submittedAt,
      entity.reviewedAt,
      entity.approvedAt
    );
  }
}
