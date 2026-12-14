import { Controller, Post, Body, Param, Inject, UseInterceptors, UploadedFiles } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { SubmitApplicationHandler } from '../../../application/use-cases/trade-license/handlers/SubmitApplicationHandler';
import { SubmitApplicationCommand } from '../../../application/use-cases/trade-license/commands/SubmitApplicationCommand';
import { ITradeLicenseRepository } from '../../../domain/repositories/ITradeLicenseRepository';
import { ApplicationStatus } from '../../../domain/value-objects/ApplicationStatus';

@Controller('trade-license')
export class TradeLicenseController {
  constructor(
    private readonly submitApplicationHandler: SubmitApplicationHandler,
    @Inject('ITradeLicenseRepository') private readonly repository: ITradeLicenseRepository
  ) { }

  @Post('submit')
  @UseInterceptors(FilesInterceptor('files', 10, {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, cb) => {
        const randomName = Array(32).fill(null).map(() => (Math.round(Math.random() * 16)).toString(16)).join('');
        cb(null, `${randomName}${extname(file.originalname)}`);
      }
    })
  }))
  async submitApplication(
    @Body() body: { applicationId: string, applicantId: string, applicantName: string },
    @UploadedFiles() files: Express.Multer.File[]
  ) {
    const documentUrls = files ? files.map(file => `/uploads/${file.filename}`) : [];
    
    const command = new SubmitApplicationCommand(
      body.applicationId, 
      body.applicantId, 
      body.applicantName, 
      documentUrls
    );
    
    await this.submitApplicationHandler.execute(command);

    const application = await this.repository.findById(body.applicationId);

    return {
      status: application?.status || ApplicationStatus.Pending,
      sequenceOrder: application?.sequenceOrder || 2,
      submittedAt: application?.submittedAt,
      documents: application?.documents
    };
  }

  @Post(':id/review/accept')
  async reviewAccept(@Param('id') id: string) {
    const application = await this.repository.findById(id);
    if (!application) throw new Error("Not found");

    application.accept();
    await this.repository.save(application);

    return {
      status: application.status,
      sequenceOrder: application.sequenceOrder,
      reviewedAt: application.reviewedAt
    };
  }

  @Post(':id/review/reject')
  async reviewReject(@Param('id') id: string) {
    const application = await this.repository.findById(id);
    if (!application) throw new Error("Not found");

    application.reject();
    await this.repository.save(application);

    return {
      status: application.status,
      sequenceOrder: application.sequenceOrder
    };
  }

  @Post(':id/approve')
  async approve(@Param('id') id: string) {
    const application = await this.repository.findById(id);
    if (!application) throw new Error("Not found");

    application.approve();
    await this.repository.save(application);

    return {
      status: application.status,
      sequenceOrder: application.sequenceOrder,
      approvedAt: application.approvedAt
    };
  }

  @Post(':id/approve/reject')
  async approveReject(@Param('id') id: string) {
    const application = await this.repository.findById(id);
    if (!application) throw new Error("Not found");

    application.finalReject();
    await this.repository.save(application);

    return {
      status: application.status,
      sequenceOrder: application.sequenceOrder
    };
  }
}
