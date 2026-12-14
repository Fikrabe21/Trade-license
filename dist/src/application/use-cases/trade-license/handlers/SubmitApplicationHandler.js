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
exports.SubmitApplicationHandler = void 0;
const TradeLicenseApplication_1 = require("../../../../domain/aggregate-roots/TradeLicenseApplication");
const common_1 = require("@nestjs/common");
let SubmitApplicationHandler = class SubmitApplicationHandler {
    constructor(repository) {
        this.repository = repository;
    }
    async execute(command) {
        let application = await this.repository.findById(command.applicationId);
        if (!application) {
            application = TradeLicenseApplication_1.TradeLicenseApplication.createNew(command.applicationId, command._applicantId, command.applicantName);
        }
        if (command.documents && command.documents.length > 0) {
            application.attachDocuments(command.documents);
        }
        else {
            throw new Error("At least one document is required for submission.");
        }
        application.submit();
        await this.repository.save(application);
    }
};
exports.SubmitApplicationHandler = SubmitApplicationHandler;
exports.SubmitApplicationHandler = SubmitApplicationHandler = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ITradeLicenseRepository')),
    __metadata("design:paramtypes", [Object])
], SubmitApplicationHandler);
//# sourceMappingURL=SubmitApplicationHandler.js.map