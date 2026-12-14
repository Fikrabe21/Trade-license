import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, AlignmentType } from 'docx';
import * as fs from 'fs';

const doc = new Document({
    sections: [{
        properties: {},
        children: [
            new Paragraph({
                text: "QH2709 Trade License System - Project Documentation",
                heading: HeadingLevel.HEADING_1,
                alignment: AlignmentType.CENTER,
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
                children: [
                    new TextRun({
                        text: "System Architecture",
                        bold: true,
                        size: 28,
                    }),
                ],
            }),
            new Paragraph({
                text: "The system is built with a NestJS backend and a Vanilla JS frontend. It manages the lifecycle of trade licenses through three distinct roles: Submitter, Reviewer, and Approver.",
            }),
            new Paragraph({ text: "" }),

            // Workflow Alignment
            new Paragraph({
                children: [
                    new TextRun({
                        text: "Unified Workflow Stages",
                        bold: true,
                        size: 28,
                    }),
                ],
            }),
            new Paragraph({ text: "All roles align with the following standard stages:" }),
            new Paragraph({ text: "• Draft: Initial state during document preparation and submission.", bullet: { level: 0 } }),
            new Paragraph({ text: "• Review: Stage where the Reviewer verifies the application details.", bullet: { level: 0 } }),
            new Paragraph({ text: "• Approval: Stage where the Approver grants the final license.", bullet: { level: 0 } }),
            new Paragraph({ text: "• Issued: Final state indicating the license is active.", bullet: { level: 0 } }),
            new Paragraph({ text: "• Rejected: Terminated state if the Reviewer or Approver finds issues.", bullet: { level: 0 } }),
            new Paragraph({ text: "" }),

            // Rejection Logic
            new Paragraph({
                children: [
                    new TextRun({
                        text: "Rejection Capabilities",
                        bold: true,
                        size: 28,
                    }),
                ],
            }),
            new Paragraph({
                text: "The system now includes robust rejection handling at multiple stages of the workflow:",
            }),
            new Paragraph({
                children: [new TextRun({ text: "1. Reviewer Rejection:", bold: true })],
            }),
            new Paragraph({ text: "The Reviewer can reject an application during the inspection phase if the documents are incorrect or incomplete." }),
            
            new Paragraph({
                children: [new TextRun({ text: "2. Approver Rejection:", bold: true })],
            }),
            new Paragraph({ text: "Even after a review is passed, the Approver has the final authority to reject an application before the license is issued." }),
            new Paragraph({ text: "" }),

            // Document Management
            new Paragraph({
                children: [
                    new TextRun({
                        text: "Document Uploads & Security",
                        bold: true,
                        size: 28,
                    }),
                ],
            }),
            new Paragraph({
                text: "Submitters can upload physical files which are stored securely in the '/uploads' directory and served statically for Reviewers to inspect.",
            }),
            new Paragraph({ text: "" }),

            // Q&A
            new Paragraph({
                children: [
                    new TextRun({
                        text: "Operational Q&A",
                        bold: true,
                        size: 28,
                    }),
                ],
            }),
            new Paragraph({ children: [new TextRun({ text: "Q: What happens when an application is rejected?", bold: true })] }),
            new Paragraph({ text: "A: The status changes to 'REJECTED', and all further actions are disabled. The audit log reflects this termination." }),
            new Paragraph({ children: [new TextRun({ text: "Q: Can a rejected application be resubmitted?", bold: true })] }),
            new Paragraph({ text: "A: Currently, a rejection is final. A new application with a new ID would need to be started." }),
        ],
    }],
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("Project_Documentation.docx", buffer);
    console.log("Rejection Logic Documentation updated.");
});
