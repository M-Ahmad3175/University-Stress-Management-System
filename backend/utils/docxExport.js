const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, HeadingLevel } = require('docx');

const generateDocx = async (responses) => {
  const rows = [
    new TableRow({
      children: [
        new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Name", bold: true })], alignment: AlignmentType.CENTER })] }),
        new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Status", bold: true })], alignment: AlignmentType.CENTER })] }),
        new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Stress Frequency", bold: true })], alignment: AlignmentType.CENTER })] }),
        new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Main Source", bold: true })], alignment: AlignmentType.CENTER })] }),
        new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Sleep Hours", bold: true })], alignment: AlignmentType.CENTER })] }),
        new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Submitted", bold: true })], alignment: AlignmentType.CENTER })] }),
      ],
    }),
  ];

  for (const r of responses) {
    rows.push(
      new TableRow({
        children: [
          new TableCell({ children: [new Paragraph(r.fullName || 'N/A')] }),
          new TableCell({ children: [new Paragraph(r.currentStatus || 'N/A')] }),
          new TableCell({ children: [new Paragraph(r.stressFrequency || 'N/A')] }),
          new TableCell({ children: [new Paragraph(r.mainStressSource || 'N/A')] }),
          new TableCell({ children: [new Paragraph(r.sleepHours || 'N/A')] }),
          new TableCell({ children: [new Paragraph(new Date(r.submittedAt).toLocaleDateString())] }),
        ],
      })
    );
  }

  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          text: "University Stress Measure - Survey Report",
          heading: HeadingLevel.TITLE,
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({
          text: `Generated on: ${new Date().toLocaleString()}`,
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({ text: "" }),
        new Paragraph({
          text: `Total Responses: ${responses.length}`,
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({ text: "" }),
        new Table({
          rows: rows,
          width: { size: 100, type: WidthType.PERCENTAGE },
        }),
        new Paragraph({ text: "" }),
        new Paragraph({
          text: "Note: Full responses with all details are available in the admin dashboard.",
          alignment: AlignmentType.CENTER,
        }),
      ],
    }],
  });

  const buffer = await Packer.toBuffer(doc);
  return buffer;
};

module.exports = { generateDocx };