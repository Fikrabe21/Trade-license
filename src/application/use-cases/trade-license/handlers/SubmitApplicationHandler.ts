import { SubmitApplicationCommand } from '../commands/SubmitApplicationCommand';
import { ITradeLicenseRepository } from '../../../../domain/repositories/ITradeLicenseRepository';
import { TradeLicenseApplication } from '../../../../domain/aggregate-roots/TradeLicenseApplication';
import { Injectable, Inject } from '@nestjs/common';

@Injectable()
export class SubmitApplicationHandler {
  constructor(
    @Inject('ITradeLicenseRepository') private readonly repository: ITradeLicenseRepository
  ) {}

  async execute(command: SubmitApplicationCommand): Promise<void> {
    // 1. Fetch or create the application
    let application = await this.repository.findById(command.applicationId);
    
    if (!application) {
      application = TradeLicenseApplication.createNew(command.applicationId, command._applicantId, command.applicantName);
    }
    if (command.documents && command.documents.length > 0) {
      application.attachDocuments(command.documents);
    } else {
      throw new Error("At least one document is required for submission.");
    }
    
    application.submit();
    await this.repository.save(application);
  }
}
