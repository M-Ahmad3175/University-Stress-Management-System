const Response = require('../models/Response');

// @desc    Submit new survey response
// @route   POST /api/survey/submit
// @access  Public
const submitSurvey = async (req, res) => {
  try {
    const responseData = req.body;

    // Validate required fields are present
    const requiredFields = [
      'fullName', 'ageGroup', 'currentStatus', 'stressedOften',
      'mainStressSource', 'stressFrequency', 'performanceAffected',
      'sleepHours', 'supportAdequate', 'awarenessParticipation', 'supportImportance'
    ];

    for (const field of requiredFields) {
      if (!responseData[field]) {
        return res.status(400).json({ message: `${field} is required` });
      }
    }

    const response = await Response.create(responseData);
    res.status(201).json({
      success: true,
      message: 'Survey response submitted successfully',
      data: response,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all responses (Admin only - handled by route middleware)
// @route   GET /api/survey/responses
// @access  Private
const getAllResponses = async (req, res) => {
  try {
    const responses = await Response.find({}).sort({ submittedAt: -1 });
    res.json(responses);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single response by ID
// @route   GET /api/survey/responses/:id
// @access  Private
const getResponseById = async (req, res) => {
  try {
    const response = await Response.findById(req.params.id);
    if (!response) {
      return res.status(404).json({ message: 'Response not found' });
    }
    res.json(response);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete response by ID
// @route   DELETE /api/survey/responses/:id
// @access  Private
const deleteResponse = async (req, res) => {
  try {
    const response = await Response.findById(req.params.id);
    if (!response) {
      return res.status(404).json({ message: 'Response not found' });
    }
    await response.deleteOne();
    res.json({ message: 'Response deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Search and filter responses
// @route   GET /api/survey/responses/search/filter
// @access  Private
const filterResponses = async (req, res) => {
  try {
    const { search, ageGroup, status } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    if (ageGroup) {
      query.ageGroup = ageGroup;
    }

    if (status) {
      query.currentStatus = status;
    }

    const responses = await Response.find(query).sort({ submittedAt: -1 });
    res.json(responses);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  submitSurvey,
  getAllResponses,
  getResponseById,
  deleteResponse,
  filterResponses,
};