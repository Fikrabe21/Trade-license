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
exports.TypeOrmTradeLicenseRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const TradeLicenseApplication_1 = require("../../../../domain/aggregate-roots/TradeLicenseApplication");
const TradeLicenseEntity_1 = require("../entities/TradeLicenseEntity");
let TypeOrmTradeLicenseRepository = class TypeOrmTradeLicenseRepository {
    constructor(ormRepository) {
        this.ormRepository = ormRepository;
    }
    async save(application) {
        const entity = new TradeLicenseEntity_1.TradeLicenseEntity();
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
    async findById(id) {
        const entity = await this.ormRepository.findOne({ where: { id } });
        if (!entity)
            return null;
        return TradeLicenseApplication_1.TradeLicenseApplication.reconstitute(entity.id, entity.applicantId, entity.applicantName, entity.status, entity.documents || [], entity.sequenceOrder, entity.submittedAt, entity.reviewedAt, entity.approvedAt);
    }
};
exports.TypeOrmTradeLicenseRepository = TypeOrmTradeLicenseRepository;
exports.TypeOrmTradeLicenseRepository = TypeOrmTradeLicenseRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(TradeLicenseEntity_1.TradeLicenseEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], TypeOrmTradeLicenseRepository);
//# sourceMappingURL=TypeOrmTradeLicenseRepository.js.map