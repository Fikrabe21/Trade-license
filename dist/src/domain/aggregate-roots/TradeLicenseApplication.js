"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TradeLicenseApplication = void 0;
const ApplicationStatus_1 = require("../value-objects/ApplicationStatus");
class TradeLicenseApplication {
    constructor(name, id, applicantId) {
        this._applicantName = name;
        this._id = id;
        this._applicantId = applicantId;
        this._status = ApplicationStatus_1.ApplicationStatus.Pending;
        this._documents = [];
        this._sequenceOrder = 1;
    }
    static createNew(id, applicantId, _name) {
        return new TradeLicenseApplication(_name, id, applicantId);
    }
    get applicantName() { return this._applicantName; }
    get id() { return this._id; }
    get applicantId() { return this._applicantId; }
    get status() { return this._status; }
    get sequenceOrder() { return this._sequenceOrder; }
    get documents() { return [...this._documents]; }
    get submittedAt() { return this._submittedAt; }
    get reviewedAt() { return this._reviewedAt; }
    get approvedAt() { return this._approvedAt; }
    static reconstitute(id, applicantId, applicantName, status, documents, sequenceOrder, submittedAt, reviewedAt, approvedAt) {
        const app = new TradeLicenseApplication(applicantName, id, applicantId);
        app._status = status;
        app._documents = [...documents];
        app._sequenceOrder = sequenceOrder;
        app._submittedAt = submittedAt;
        app._reviewedAt = reviewedAt;
        app._approvedAt = approvedAt;
        return app;
    }
    attachDocuments(docs) {
        if (this._status !== ApplicationStatus_1.ApplicationStatus.Pending && this._status !== ApplicationStatus_1.ApplicationStatus.Adjusting) {
            throw new Error("Cannot attach documents unless pending or adjusting.");
        }
        this._documents.push(...docs);
    }
    submit() {
        if (this._status !== ApplicationStatus_1.ApplicationStatus.Pending && this._status !== ApplicationStatus_1.ApplicationStatus.Adjusting) {
            throw new Error(`Cannot submit application in ${this._status} status.`);
        }
        this._status = ApplicationStatus_1.ApplicationStatus.Pending;
        this._sequenceOrder = 2;
        this._submittedAt = new Date();
    }
    cancel() {
        this._status = ApplicationStatus_1.ApplicationStatus.Rejected;
    }
    accept() {
        if (this._status !== ApplicationStatus_1.ApplicationStatus.Pending) {
            throw new Error("Only pending applications can be accepted by a reviewer.");
        }
        this._status = ApplicationStatus_1.ApplicationStatus.Reviewed;
        this._sequenceOrder = 3;
        this._reviewedAt = new Date();
    }
    reject() {
        if (this._status !== ApplicationStatus_1.ApplicationStatus.Pending) {
            throw new Error("Only pending applications can be rejected by a reviewer.");
        }
        this._status = ApplicationStatus_1.ApplicationStatus.Rejected;
    }
    adjust() {
        if (this._status !== ApplicationStatus_1.ApplicationStatus.Pending) {
            throw new Error("Only pending applications can be sent for adjustment.");
        }
        this._status = ApplicationStatus_1.ApplicationStatus.Adjusting;
        this._sequenceOrder = 1;
    }
    approve() {
        if (this._status !== ApplicationStatus_1.ApplicationStatus.Reviewed) {
            throw new Error("Only reviewed applications can be approved.");
        }
        this._status = ApplicationStatus_1.ApplicationStatus.Approved;
        this._sequenceOrder = 4;
        this._approvedAt = new Date();
    }
    finalReject() {
        if (this._status !== ApplicationStatus_1.ApplicationStatus.Reviewed) {
            throw new Error("Only reviewed applications can be rejected by an approver.");
        }
        this._status = ApplicationStatus_1.ApplicationStatus.Rejected;
    }
    reread() {
        if (this._status !== ApplicationStatus_1.ApplicationStatus.Reviewed) {
            throw new Error("Only reviewed applications can be rereviewed.");
        }
        this._status = ApplicationStatus_1.ApplicationStatus.Pending;
        this._sequenceOrder = 2;
    }
}
exports.TradeLicenseApplication = TradeLicenseApplication;
//# sourceMappingURL=TradeLicenseApplication.js.map