const Response = require('../models/Response');

// @desc    Get analytics data for dashboard
// @route   GET /api/analytics/data
// @access  Private
const getAnalyticsData = async (req, res) => {
  try {
    const responses = await Response.find({});

    const totalResponses = responses.length;

    // Stress Frequency Analysis
    const stressFrequencyCounts = {
      Daily: 0,
      'Several times a week': 0,
      Weekly: 0,
      Monthly: 0,
      Rarely: 0,
    };
    responses.forEach(r => stressFrequencyCounts[r.stressFrequency]++);

    // Major Stress Sources
    const stressSourcesCounts = {};
    responses.forEach(r => {
      stressSourcesCounts[r.mainStressSource] = (stressSourcesCounts[r.mainStressSource] || 0) + 1;
    });

    // Sleep Pattern Statistics
    const sleepHoursCounts = {
      'Less than 4 hours': 0,
      '4-6 hours': 0,
      '6-8 hours': 0,
      'More than 8 hours': 0,
    };
    responses.forEach(r => sleepHoursCounts[r.sleepHours]++);

    // Support Importance Analysis
    const supportImportanceCounts = {
      'Very Important': 0,
      Important: 0,
      Neutral: 0,
      'Not Important': 0,
      'Not at all Important': 0,
    };
    responses.forEach(r => supportImportanceCounts[r.supportImportance]++);

    // Awareness Program Participation
    const awarenessParticipationCounts = {
      Yes: 0,
      No: 0,
      Maybe: 0,
    };
    responses.forEach(r => awarenessParticipationCounts[r.awarenessParticipation]++);

    // Student vs Employee Comparison
    const studentVsEmployee = {
      Student: { count: 0, avgStressFrequency: {} },
      Employee: { count: 0, avgStressFrequency: {} },
      'Both Student & Employee': { count: 0, avgStressFrequency: {} },
    };
    
    const frequencyWeights = { Daily: 5, 'Several times a week': 4, Weekly: 3, Monthly: 2, Rarely: 1 };
    
    responses.forEach(r => {
      const status = r.currentStatus;
      if (studentVsEmployee[status]) {
        studentVsEmployee[status].count++;
        const weight = frequencyWeights[r.stressFrequency];
        if (!studentVsEmployee[status].totalWeight) studentVsEmployee[status].totalWeight = 0;
        studentVsEmployee[status].totalWeight = (studentVsEmployee[status].totalWeight || 0) + weight;
      }
    });

    // Top Reported Stress Factors
    const stressFactorsCounts = {};
    responses.forEach(r => {
      r.stressFactors?.forEach(factor => {
        stressFactorsCounts[factor] = (stressFactorsCounts[factor] || 0) + 1;
      });
    });
    const topStressFactors = Object.entries(stressFactorsCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, value]) => ({ name, value }));

    // Top Suggested Improvements (from wellbeingSuggestions)
    // For simplicity, we'll count keywords - in production use NLP
    const improvementKeywords = {};
    responses.forEach(r => {
      if (r.wellbeingSuggestions) {
        const words = r.wellbeingSuggestions.toLowerCase().split(/\s+/);
        const commonWords = ['mental', 'health', 'support', 'counseling', 'workshops', 'flexible', 'breaks', 'awareness'];
        commonWords.forEach(word => {
          if (r.wellbeingSuggestions.toLowerCase().includes(word)) {
            improvementKeywords[word] = (improvementKeywords[word] || 0) + 1;
          }
        });
      }
    });
    const topImprovements = Object.entries(improvementKeywords)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, value]) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), value }));

    res.json({
      totalResponses,
      stressFrequencyCounts,
      stressSourcesCounts,
      sleepHoursCounts,
      supportImportanceCounts,
      awarenessParticipationCounts,
      studentVsEmployee: {
        Student: { count: studentVsEmployee.Student?.count || 0, avgStressScore: studentVsEmployee.Student?.totalWeight ? (studentVsEmployee.Student.totalWeight / studentVsEmployee.Student.count).toFixed(1) : 0 },
        Employee: { count: studentVsEmployee.Employee?.count || 0, avgStressScore: studentVsEmployee.Employee?.totalWeight ? (studentVsEmployee.Employee.totalWeight / studentVsEmployee.Employee.count).toFixed(1) : 0 },
        Both: { count: studentVsEmployee['Both Student & Employee']?.count || 0, avgStressScore: studentVsEmployee['Both Student & Employee']?.totalWeight ? (studentVsEmployee['Both Student & Employee'].totalWeight / studentVsEmployee['Both Student & Employee'].count).toFixed(1) : 0 },
      },
      topStressFactors,
      topImprovements,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getAnalyticsData };