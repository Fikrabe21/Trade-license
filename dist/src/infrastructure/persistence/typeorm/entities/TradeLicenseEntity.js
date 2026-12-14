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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TradeLicenseEntity = void 0;
const typeorm_1 = require("typeorm");
const ApplicationStatus_1 = require("../../../../domain/value-objects/ApplicationStatus");
let TradeLicenseEntity = class TradeLicenseEntity {
};
exports.TradeLicenseEntity = TradeLicenseEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)(),
    __metadata("design:type", String)
], TradeLicenseEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ApplicationStatus_1.ApplicationStatus,
        default: ApplicationStatus_1.ApplicationStatus.Pending
    }),
    __metadata("design:type", String)
], TradeLicenseEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], TradeLicenseEntity.prototype, "applicantId", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], TradeLicenseEntity.prototype, "applicantName", void 0);
__decorate([
    (0, typeorm_1.Column)('simple-array', { default: '' }),
    __metadata("design:type", Array)
], TradeLicenseEntity.prototype, "documents", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], TradeLicenseEntity.prototype, "sequenceOrder", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Date)
], TradeLicenseEntity.prototype, "submittedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Date)
], TradeLicenseEntity.prototype, "reviewedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Date)
], TradeLicenseEntity.prototype, "approvedAt", void 0);
exports.TradeLicenseEntity = TradeLicenseEntity = __decorate([
    (0, typeorm_1.Entity)('trade_licenses')
], TradeLicenseEntity);
//# sourceMappingURL=TradeLicenseEntity.js.map