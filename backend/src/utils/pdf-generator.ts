import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

type ReceiptData = {
  receiptNumber: string;
  guestName: string;
  village: string;
  amount: number;
  paymentMethod: string;
  date: string;
  bride: string;
  groom: string;
  venue: string;
};

export const generatePdfReceipt = (data: ReceiptData, outputPath: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: "A5", margin: 30 });
      const stream = fs.createWriteStream(outputPath);
      doc.pipe(stream);

      // Gold-purple border decoration
      doc.rect(10, 10, doc.page.width - 20, doc.page.height - 20)
         .lineWidth(1)
         .stroke("#d4af37");

      doc.rect(15, 15, doc.page.width - 30, doc.page.height - 30)
         .lineWidth(0.5)
         .stroke("#8b5cf6");

      // Title header
      doc.fillColor("#4c1d95")
         .font("Times-Bold")
         .fontSize(22)
         .text("SMART MOYI", { align: "center" });

      doc.fillColor("#d4af37")
         .font("Times-Italic")
         .fontSize(10)
         .text("Priya & Chandru's Wedding Contribution Receipt", { align: "center" })
         .moveDown(1.5);

      doc.fillColor("#1f2937")
         .font("Helvetica-Bold")
         .fontSize(12)
         .text(`Receipt Reference: ${data.receiptNumber}`, { align: "left" })
         .text(`Date: ${data.date}`, { align: "right" })
         .moveDown(1);

      doc.moveTo(30, doc.y).lineTo(doc.page.width - 30, doc.y).stroke("#e5e7eb").moveDown(1);

      // Body Grid details
      doc.font("Helvetica")
         .fontSize(11)
         .fillColor("#4b5563")
         .text("Guest Contributor:")
         .fillColor("#111827")
         .font("Helvetica-Bold")
         .text(data.guestName)
         .moveDown(0.5);

      doc.font("Helvetica")
         .fillColor("#4b5563")
         .text("Village / Origin:")
         .fillColor("#111827")
         .font("Helvetica-Bold")
         .text(data.village)
         .moveDown(0.5);

      doc.font("Helvetica")
         .fillColor("#4b5563")
         .text("Payment Mode:")
         .fillColor("#111827")
         .font("Helvetica-Bold")
         .text(data.paymentMethod)
         .moveDown(1.5);

      // Large Amount highlights
      doc.rect(30, doc.y, doc.page.width - 60, 45)
         .fill("#8b5cf6");

      doc.fillColor("#ffffff")
         .font("Helvetica-Bold")
         .fontSize(16)
         .text(`TOTAL RECEIVED: INR ${data.amount.toLocaleString("en-IN")}.00`, 40, doc.y + 15, { align: "center" })
         .moveDown(2);

      // Footer blessings
      doc.fillColor("#9ca3af")
         .font("Times-Italic")
         .fontSize(9)
         .text("Thank you for your blessings and presence.", 30, doc.page.height - 60, { align: "center" });

      doc.end();

      stream.on("finish", () => {
        resolve(outputPath);
      });
    } catch (err) {
      reject(err);
    }
  });
};
