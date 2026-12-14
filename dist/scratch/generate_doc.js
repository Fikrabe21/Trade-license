"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const docx_1 = require("docx");
const fs = require("fs");
const doc = new docx_1.Document({
    sections: [{
            properties: {},
            children: [
                new docx_1.Paragraph({
                    text: "QH2709 Trade License System - Project Documentation",
                    heading: docx_1.HeadingLevel.HEADING_1,
                    alignment: docx_1.AlignmentType.CENTER,
                }),
                new docx_1.Paragraph({ text: "" }),
                new docx_1.Paragraph({
                    children: [
                        new docx_1.TextRun({
                            text: "System Architecture",
                            bold: true,
                            size: 28,
                        }),
                    ],
                }),
                new docx_1.Paragraph({
                    text: "The system is built with a NestJS backend and a Vanilla JS frontend. It manages the lifecycle of trade licenses through three distinct roles: Submitter, Reviewer, and Approver.",
                }),
                new docx_1.Paragraph({ text: "" }),
                new docx_1.Paragraph({
                    children: [
                        new docx_1.TextRun({
                            text: "Unified Workflow Stages",
                            bold: true,
                            size: 28,
                        }),
                    ],
                }),
                new docx_1.Paragraph({ text: "All roles align with the following standard stages:" }),
                new docx_1.Paragraph({ text: "• Draft: Initial state during document preparation and submission.", bullet: { level: 0 } }),
                new docx_1.Paragraph({ text: "• Review: Stage where the Reviewer verifies the application details.", bullet: { level: 0 } }),
                new docx_1.Paragraph({ text: "• Approval: Stage where the Approver grants the final license.", bullet: { level: 0 } }),
                new docx_1.Paragraph({ text: "• Issued: Final state indicating the license is active.", bullet: { level: 0 } }),
                new docx_1.Paragraph({ text: "• Rejected: Terminated state if the Reviewer or Approver finds issues.", bullet: { level: 0 } }),
                new docx_1.Paragraph({ text: "" }),
                new docx_1.Paragraph({
                    children: [
                        new docx_1.TextRun({
                            text: "Rejection Capabilities",
                            bold: true,
                            size: 28,
                        }),
                    ],
                }),
                new docx_1.Paragraph({
                    text: "The system now includes robust rejection handling at multiple stages of the workflow:",
                }),
                new docx_1.Paragraph({
                    children: [new docx_1.TextRun({ text: "1. Reviewer Rejection:", bold: true })],
                }),
                new docx_1.Paragraph({ text: "The Reviewer can reject an application during the inspection phase if the documents are incorrect or incomplete." }),
                new docx_1.Paragraph({
                    children: [new docx_1.TextRun({ text: "2. Approver Rejection:", bold: true })],
                }),
                new docx_1.Paragraph({ text: "Even after a review is passed, the Approver has the final authority to reject an application before the license is issued." }),
                new docx_1.Paragraph({ text: "" }),
                new docx_1.Paragraph({
                    children: [
                        new docx_1.TextRun({
                            text: "Document Uploads & Security",
                            bold: true,
                            size: 28,
                        }),
                    ],
                }),
                new docx_1.Paragraph({
                    text: "Submitters can upload physical files which are stored securely in the '/uploads' directory and served statically for Reviewers to inspect.",
                }),
                new docx_1.Paragraph({ text: "" }),
                new docx_1.Paragraph({
                    children: [
                        new docx_1.TextRun({
                            text: "Operational Q&A",
                            bold: true,
                            size: 28,
                        }),
                    ],
                }),
                new docx_1.Paragraph({ children: [new docx_1.TextRun({ text: "Q: What happens when an application is rejected?", bold: true })] }),
                new docx_1.Paragraph({ text: "A: The status changes to 'REJECTED', and all further actions are disabled. The audit log reflects this termination." }),
                new docx_1.Paragraph({ children: [new docx_1.TextRun({ text: "Q: Can a rejected application be resubmitted?", bold: true })] }),
                new docx_1.Paragraph({ text: "A: Currently, a rejection is final. A new application with a new ID would need to be started." }),
            ],
        }],
});
docx_1.Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("Project_Documentation.docx", buffer);
    console.log("Rejection Logic Documentation updated.");
});
//# sourceMappingURL=generate_doc.js.map