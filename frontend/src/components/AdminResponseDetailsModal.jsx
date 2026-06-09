import React from 'react';

const ResponseDetailsModal = ({ isOpen, onClose, response }) => {
  if (!isOpen || !response) return null;

  const sections = [
    { title: 'Respondent Info', fields: ['fullName', 'email', 'ageGroup', 'currentStatus'] },
    { title: 'Stress Assessment', fields: ['stressedOften', 'mainStressSource', 'stressFrequency', 'performanceAffected', 'sleepHours'] },
    { title: 'Stress Factors & Effects', fields: ['stressFactors', 'stressEffects'] },
    { title: 'Support', fields: ['supportAdequate', 'stressReductionMeasures', 'awarenessParticipation', 'supportImportance'] },
    { title: 'Open Feedback', fields: ['additionalSupport', 'wellbeingSuggestions', 'biggestChallenge', 'stressImpact', 'recommendedImprovements', 'selfManagementTechniques'] },
  ];

  const formatValue = (value) => {
    if (Array.isArray(value)) return value.join(', ') || 'None';
    if (!value) return 'Not provided';
    return value;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Response Details</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
        </div>
        <div className="p-6 space-y-6">
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
            Submitted: {new Date(response.submittedAt).toLocaleString()}
          </div>
          {sections.map(section => (
            <div key={section.title}>
              <h4 className="text-lg font-semibold text-primary-700 dark:text-primary-400 mb-3 border-b border-gray-200 pb-1">{section.title}</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {section.fields.map(field => (
                  <div key={field}>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400 block capitalize">
                      {field.replace(/([A-Z])/g, ' $1').trim()}:
                    </span>
                    <span className="text-gray-800 dark:text-gray-200">
                      {formatValue(response[field])}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResponseDetailsModal;