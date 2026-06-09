const Response = require('../models/Response');
const { generateCSV } = require('../utils/csvExport');
const { generateDocx } = require('../utils/docxExport');
const { generatePDF } = require('../utils/pdfExport');

// @desc    Export responses as CSV
// @route   GET /api/admin/export/csv
// @access  Private
const exportCSV = async (req, res) => {
  try {
    const responses = await Response.find({}).sort({ submittedAt: -1 });
    const csv = await generateCSV(responses);
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=usm_responses_${Date.now()}.csv`);
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: 'Error generating CSV', error: error.message });
  }
};

// @desc    Export responses as DOCX
// @route   GET /api/admin/export/docx
// @access  Private
const exportDOCX = async (req, res) => {
  try {
    const responses = await Response.find({}).sort({ submittedAt: -1 });
    const buffer = await generateDocx(responses);
    
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    res.setHeader('Content-Disposition', `attachment; filename=usm_responses_${Date.now()}.docx`);
    res.send(buffer);
  } catch (error) {
    res.status(500).json({ message: 'Error generating DOCX', error: error.message });
  }
};

// @desc    Export responses as PDF
// @route   GET /api/admin/export/pdf
// @access  Private
const exportPDF = async (req, res) => {
  try {
    const responses = await Response.find({}).sort({ submittedAt: -1 });
    const buffer = await generatePDF(responses);
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=usm_responses_${Date.now()}.pdf`);
    res.send(buffer);
  } catch (error) {
    res.status(500).json({ message: 'Error generating PDF', error: error.message });
  }
};

module.exports = { exportCSV, exportDOCX, exportPDF };