"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TradeLicenseController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const path_1 = require("path");
const SubmitApplicationHandler_1 = require("../../../application/use-cases/trade-license/handlers/SubmitApplicationHandler");
const SubmitApplicationCommand_1 = require("../../../application/use-cases/trade-license/commands/SubmitApplicationCommand");
const ApplicationStatus_1 = require("../../../domain/value-objects/ApplicationStatus");
let TradeLicenseController = class TradeLicenseController {
    constructor(submitApplicationHandler, repository) {
        this.submitApplicationHandler = submitApplicationHandler;
        this.repository = repository;
    }
    async submitApplication(body, files) {
        const documentUrls = files ? files.map(file => `/uploads/${file.filename}`) : [];
        const command = new SubmitApplicationCommand_1.SubmitApplicationCommand(body.applicationId, body.applicantId, body.applicantName, documentUrls);
        await this.submitApplicationHandler.execute(command);
        const application = await this.repository.findById(body.applicationId);
        return {
            status: application?.status || ApplicationStatus_1.ApplicationStatus.Pending,
            sequenceOrder: application?.sequenceOrder || 2,
            submittedAt: application?.submittedAt,
            documents: application?.documents
        };
    }
    async reviewAccept(id) {
        const application = await this.repository.findById(id);
        if (!application)
            throw new Error("Not found");
        application.accept();
        await this.repository.save(application);
        return {
            status: application.status,
            sequenceOrder: application.sequenceOrder,
            reviewedAt: application.reviewedAt
        };
    }
    async reviewReject(id) {
        const application = await this.repository.findById(id);
        if (!application)
            throw new Error("Not found");
        application.reject();
        await this.repository.save(application);
        return {
            status: application.status,
            sequenceOrder: application.sequenceOrder
        };
    }
    async approve(id) {
        const application = await this.repository.findById(id);
        if (!application)
            throw new Error("Not found");
        application.approve();
        await this.repository.save(application);
        return {
            status: application.status,
            sequenceOrder: application.sequenceOrder,
            approvedAt: application.approvedAt
        };
    }
    async approveReject(id) {
        const application = await this.repository.findById(id);
        if (!application)
            throw new Error("Not found");
        application.finalReject();
        await this.repository.save(application);
        return {
            status: application.status,
            sequenceOrder: application.sequenceOrder
        };
    }
};
exports.TradeLicenseController = TradeLicenseController;
__decorate([
    (0, common_1.Post)('submit'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('files', 10, {
        storage: (0, multer_1.diskStorage)({
            destination: './uploads',
            filename: (req, file, cb) => {
                const randomName = Array(32).fill(null).map(() => (Math.round(Math.random() * 16)).toString(16)).join('');
                cb(null, `${randomName}${(0, path_1.extname)(file.originalname)}`);
            }
        })
    })),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Array]),
    __metadata("design:returntype", Promise)
], TradeLicenseController.prototype, "submitApplication", null);
__decorate([
    (0, common_1.Post)(':id/review/accept'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TradeLicenseController.prototype, "reviewAccept", null);
__decorate([
    (0, common_1.Post)(':id/review/reject'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TradeLicenseController.prototype, "reviewReject", null);
__decorate([
    (0, common_1.Post)(':id/approve'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TradeLicenseController.prototype, "approve", null);
__decorate([
    (0, common_1.Post)(':id/approve/reject'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TradeLicenseController.prototype, "approveReject", null);
exports.TradeLicenseController = TradeLicenseController = __decorate([
    (0, common_1.Controller)('trade-license'),
    __param(1, (0, common_1.Inject)('ITradeLicenseRepository')),
    __metadata("design:paramtypes", [SubmitApplicationHandler_1.SubmitApplicationHandler, Object])
], TradeLicenseController);
//# sourceMappingURL=TradeLicenseController.js.map