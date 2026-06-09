const PDFDocument = require('pdfkit');
const { PassThrough } = require('stream');

const generatePDF = async (responses) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50, size: 'A4' });
    const stream = new PassThrough();
    const chunks = [];

    doc.on('data', chunk => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    // Title
    doc.fontSize(20).text('University Stress Measure - Survey Report', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Generated on: ${new Date().toLocaleString()}`, { align: 'center' });
    doc.moveDown();
    doc.fontSize(14).text(`Total Responses: ${responses.length}`, { align: 'left' });
    doc.moveDown();

    // Table headers
    const startY = doc.y;
    const colPositions = [50, 120, 200, 300, 380, 470];
    
    doc.font('Helvetica-Bold').fontSize(10);
    doc.text('Name', colPositions[0], startY);
    doc.text('Status', colPositions[1], startY);
    doc.text('Stress Freq', colPositions[2], startY);
    doc.text('Main Source', colPositions[3], startY);
    doc.text('Sleep Hours', colPositions[4], startY);
    doc.text('Date', colPositions[5], startY);
    
    doc.moveDown();
    let yPosition = doc.y;
    doc.font('Helvetica').fontSize(9);

    for (const r of responses) {
      if (yPosition > 700) {
        doc.addPage();
        yPosition = 50;
      }
      doc.text(r.fullName?.substring(0, 20) || 'N/A', colPositions[0], yPosition);
      doc.text(r.currentStatus?.substring(0, 15) || 'N/A', colPositions[1], yPosition);
      doc.text(r.stressFrequency || 'N/A', colPositions[2], yPosition);
      doc.text(r.mainStressSource?.substring(0, 15) || 'N/A', colPositions[3], yPosition);
      doc.text(r.sleepHours || 'N/A', colPositions[4], yPosition);
      doc.text(new Date(r.submittedAt).toLocaleDateString(), colPositions[5], yPosition);
      yPosition += 20;
    }

    doc.end();
    stream.end();
  });
};

module.exports = { generatePDF };