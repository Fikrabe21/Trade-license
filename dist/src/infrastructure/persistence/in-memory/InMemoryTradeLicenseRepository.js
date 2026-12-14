"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryTradeLicenseRepository = void 0;
const common_1 = require("@nestjs/common");
let InMemoryTradeLicenseRepository = class InMemoryTradeLicenseRepository {
    constructor() {
        this.storage = new Map();
    }
    async save(application) {
        this.storage.set(application.id, application);
    }
    async findById(id) {
        const app = this.storage.get(id);
        return app || null;
    }
};
exports.InMemoryTradeLicenseRepository = InMemoryTradeLicenseRepository;
exports.InMemoryTradeLicenseRepository = InMemoryTradeLicenseRepository = __decorate([
    (0, common_1.Injectable)()
], InMemoryTradeLicenseRepository);
//# sourceMappingURL=InMemoryTradeLicenseRepository.js.map