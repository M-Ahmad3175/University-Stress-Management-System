const mongoose = require('mongoose');

const responseSchema = new mongoose.Schema({
  // Respondent Information
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },

  // Demographic Information
  ageGroup: {
    type: String,
    required: true,
    enum: ['18-22', '23-27', '28-35', '36-45', '46+'],
  },
  currentStatus: {
    type: String,
    required: true,
    enum: ['Student', 'Employee', 'Both Student & Employee', 'Other'],
  },

  // Stress Assessment
  stressedOften: {
    type: String,
    required: true,
    enum: ['Yes', 'No', 'Sometimes'],
  },
  mainStressSource: {
    type: String,
    required: true,
    enum: ['Academic Pressure', 'Work Deadlines', 'Financial Issues', 'Personal Relationships', 'Health Concerns', 'Time Management', 'Other'],
  },
  stressFrequency: {
    type: String,
    required: true,
    enum: ['Daily', 'Several times a week', 'Weekly', 'Monthly', 'Rarely'],
  },
  performanceAffected: {
    type: String,
    required: true,
    enum: ['Significantly', 'Moderately', 'Slightly', 'Not at all'],
  },
  stressFactors: [{
    type: String,
    enum: ['Heavy Workload', 'Tight Deadlines', 'Financial Pressure', 'Lack of Sleep', 'Social Pressure', 'Family Expectations', 'Job Insecurity', 'Health Issues', 'Relationship Problems', 'Time Management Issues'],
  }],
  stressEffects: [{
    type: String,
    enum: ['Anxiety', 'Depression', 'Insomnia', 'Low Productivity', 'Poor Concentration', 'Physical Health Issues', 'Social Withdrawal', 'Irritability', 'Loss of Motivation', 'Burnout'],
  }],
  sleepHours: {
    type: String,
    required: true,
    enum: ['Less than 4 hours', '4-6 hours', '6-8 hours', 'More than 8 hours'],
  },

  // Mental Health Support
  supportAdequate: {
    type: String,
    required: true,
    enum: ['Strongly Agree', 'Agree', 'Neutral', 'Disagree', 'Strongly Disagree'],
  },
  stressReductionMeasures: [{
    type: String,
    enum: ['Counseling Services', 'Stress Management Workshops', 'Flexible Schedules', 'Mental Health Days', 'Wellness Programs', 'Peer Support Groups', 'Meditation Sessions', 'Physical Activities'],
  }],
  awarenessParticipation: {
    type: String,
    required: true,
    enum: ['Yes', 'No', 'Maybe'],
  },
  supportImportance: {
    type: String,
    required: true,
    enum: ['Very Important', 'Important', 'Neutral', 'Not Important', 'Not at all Important'],
  },
  additionalSupport: {
    type: String,
    trim: true,
  },
  wellbeingSuggestions: {
    type: String,
    trim: true,
  },

  // Optional Interview Questions
  biggestChallenge: {
    type: String,
    trim: true,
  },
  stressImpact: {
    type: String,
    trim: true,
  },
  availableSupportSystems: {
    type: String,
    trim: true,
  },
  recommendedImprovements: {
    type: String,
    trim: true,
  },
  selfManagementTechniques: {
    type: String,
    trim: true,
  },

  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Response', responseSchema);