const { Parser } = require('json2csv');

const generateCSV = async (responses) => {
  const fields = [
    'fullName', 'email', 'ageGroup', 'currentStatus', 'stressedOften',
    'mainStressSource', 'stressFrequency', 'performanceAffected',
    'stressFactors', 'stressEffects', 'sleepHours', 'supportAdequate',
    'stressReductionMeasures', 'awarenessParticipation', 'supportImportance',
    'additionalSupport', 'wellbeingSuggestions', 'biggestChallenge',
    'stressImpact', 'availableSupportSystems', 'recommendedImprovements',
    'selfManagementTechniques', 'submittedAt'
  ];
  
  const opts = { fields, defaultValue: '' };
  const parser = new Parser(opts);
  
  const formattedResponses = responses.map(r => ({
    ...r.toObject(),
    stressFactors: r.stressFactors ? r.stressFactors.join('; ') : '',
    stressEffects: r.stressEffects ? r.stressEffects.join('; ') : '',
    stressReductionMeasures: r.stressReductionMeasures ? r.stressReductionMeasures.join('; ') : '',
  }));
  
  return parser.parse(formattedResponses);
};

module.exports = { generateCSV };