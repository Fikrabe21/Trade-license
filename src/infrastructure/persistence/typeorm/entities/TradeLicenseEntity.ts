import { Entity, Column, PrimaryColumn } from 'typeorm';
import { ApplicationStatus } from '../../../../domain/value-objects/ApplicationStatus';

@Entity('trade_licenses')
export class TradeLicenseEntity {
  @PrimaryColumn()
  id: string;

  @Column({
    type: 'enum',
    enum: ApplicationStatus,
    default: ApplicationStatus.Pending
  })
  status: ApplicationStatus;

  @Column()
  applicantId: string;

  @Column({ nullable: true })
  applicantName: string;

  @Column('simple-array', { default: '' })
  documents: string[];

  @Column()
  sequenceOrder: number;

  @Column({ nullable: true })
  submittedAt: Date;

  @Column({ nullable: true })
  reviewedAt: Date;

  @Column({ nullable: true })
  approvedAt: Date;
}
