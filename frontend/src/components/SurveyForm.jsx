import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import toast from 'react-hot-toast';
import { submitSurvey } from '../services/api';
import ThankYouModal from './ThankYouModal';
import {
  ageGroups, statuses, yesNoOptions, stressSources, stressFrequencies,
  performanceImpacts, stressFactorOptions, stressEffectOptions, sleepHoursOptions,
  supportLevels, reductionMeasuresOptions, importanceLevels
} from '../utils/formOptions';

const SurveyForm = () => {
  const { register, handleSubmit, control, reset, formState: { errors, isSubmitting } } = useForm();
  const [showModal, setShowModal] = useState(false);

  const onSubmit = async (data) => {
    try {
      // Convert arrays to proper format
      const formattedData = {
        ...data,
        stressFactors: data.stressFactors || [],
        stressEffects: data.stressEffects || [],
        stressReductionMeasures: data.stressReductionMeasures || [],
      };
      
      const response = await submitSurvey(formattedData);
      if (response.data.success) {
        reset();
        setShowModal(true);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit survey');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary-700 dark:text-primary-400 mb-2">
            University Stress Measure
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Help us understand stress patterns to improve mental well-being support
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="card p-6 md:p-8">
          {/* Respondent Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4 border-b-2 border-primary-500 pb-2">
              Respondent Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  {...register('fullName', { required: 'Full name is required' })}
                  className="input-field"
                  placeholder="Enter your full name"
                />
                {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email (Optional)
                </label>
                <input
                  {...register('email')}
                  type="email"
                  className="input-field"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
          </div>

          {/* Demographic Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4 border-b-2 border-primary-500 pb-2">
              Demographic Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Age Group <span className="text-red-500">*</span>
                </label>
                <select {...register('ageGroup', { required: 'Age group is required' })} className="input-field">
                  <option value="">Select age group</option>
                  {ageGroups.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
                {errors.ageGroup && <p className="text-red-500 text-sm mt-1">{errors.ageGroup.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Current Status <span className="text-red-500">*</span>
                </label>
                <select {...register('currentStatus', { required: 'Status is required' })} className="input-field">
                  <option value="">Select status</option>
                  {statuses.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
                {errors.currentStatus && <p className="text-red-500 text-sm mt-1">{errors.currentStatus.message}</p>}
              </div>
            </div>
          </div>

          {/* Stress Assessment */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4 border-b-2 border-primary-500 pb-2">
              Stress Assessment
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Do you often feel stressed because of academic or work-related responsibilities? <span className="text-red-500">*</span>
                </label>
                <select {...register('stressedOften', { required: 'This field is required' })} className="input-field">
                  <option value="">Select option</option>
                  {yesNoOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
                {errors.stressedOften && <p className="text-red-500 text-sm mt-1">{errors.stressedOften.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  What is the main source of your stress? <span className="text-red-500">*</span>
                </label>
                <select {...register('mainStressSource', { required: 'Main stress source is required' })} className="input-field">
                  <option value="">Select source</option>
                  {stressSources.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
                {errors.mainStressSource && <p className="text-red-500 text-sm mt-1">{errors.mainStressSource.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  How frequently do you experience stress or anxiety? <span className="text-red-500">*</span>
                </label>
                <select {...register('stressFrequency', { required: 'Frequency is required' })} className="input-field">
                  <option value="">Select frequency</option>
                  {stressFrequencies.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
                {errors.stressFrequency && <p className="text-red-500 text-sm mt-1">{errors.stressFrequency.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Has stress affected your academic or work performance? <span className="text-red-500">*</span>
                </label>
                <select {...register('performanceAffected', { required: 'This field is required' })} className="input-field">
                  <option value="">Select impact level</option>
                  {performanceImpacts.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
                {errors.performanceAffected && <p className="text-red-500 text-sm mt-1">{errors.performanceAffected.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Which factors contribute most to stress in your life? (Select all that apply)
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {stressFactorOptions.map(factor => (
                    <label key={factor} className="flex items-center space-x-2 text-gray-700 dark:text-gray-300">
                      <input type="checkbox" {...register('stressFactors')} value={factor} className="rounded" />
                      <span>{factor}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  What effects has stress had on you? (Select all that apply)
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {stressEffectOptions.map(effect => (
                    <label key={effect} className="flex items-center space-x-2 text-gray-700 dark:text-gray-300">
                      <input type="checkbox" {...register('stressEffects')} value={effect} className="rounded" />
                      <span>{effect}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  How many hours of sleep do you get on average? <span className="text-red-500">*</span>
                </label>
                <select {...register('sleepHours', { required: 'Sleep hours are required' })} className="input-field">
                  <option value="">Select hours</option>
                  {sleepHoursOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
                {errors.sleepHours && <p className="text-red-500 text-sm mt-1">{errors.sleepHours.message}</p>}
              </div>
            </div>
          </div>

          {/* Mental Health Support */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4 border-b-2 border-primary-500 pb-2">
              Mental Health Support
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Do you feel your institution/workplace provides adequate support for mental well-being? <span className="text-red-500">*</span>
                </label>
                <select {...register('supportAdequate', { required: 'This field is required' })} className="input-field">
                  <option value="">Select option</option>
                  {supportLevels.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
                {errors.supportAdequate && <p className="text-red-500 text-sm mt-1">{errors.supportAdequate.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  What measures would help reduce stress? (Select all that apply)
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {reductionMeasuresOptions.map(measure => (
                    <label key={measure} className="flex items-center space-x-2 text-gray-700 dark:text-gray-300">
                      <input type="checkbox" {...register('stressReductionMeasures')} value={measure} className="rounded" />
                      <span>{measure}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Would you participate in mental health awareness programs if offered? <span className="text-red-500">*</span>
                </label>
                <select {...register('awarenessParticipation', { required: 'This field is required' })} className="input-field">
                  <option value="">Select option</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                  <option value="Maybe">Maybe</option>
                </select>
                {errors.awarenessParticipation && <p className="text-red-500 text-sm mt-1">{errors.awarenessParticipation.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  How important is mental health support in educational institutions? <span className="text-red-500">*</span>
                </label>
                <select {...register('supportImportance', { required: 'This field is required' })} className="input-field">
                  <option value="">Select option</option>
                  {importanceLevels.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
                {errors.supportImportance && <p className="text-red-500 text-sm mt-1">{errors.supportImportance.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  What additional support would you like from your institution/workplace?
                </label>
                <textarea {...register('additionalSupport')} rows="3" className="input-field" placeholder="Share your suggestions..."></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Any suggestions for improving student/employee well-being?
                </label>
                <textarea {...register('wellbeingSuggestions')} rows="3" className="input-field" placeholder="Your suggestions..."></textarea>
              </div>
            </div>
          </div>

          {/* Optional Interview Questions */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4 border-b-2 border-primary-500 pb-2">
              Additional Insights (Optional)
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  What do you think is the biggest challenge affecting students today?
                </label>
                <textarea {...register('biggestChallenge')} rows="2" className="input-field"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  How does stress impact daily life and academic performance?
                </label>
                <textarea {...register('stressImpact')} rows="2" className="input-field"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  What support systems are currently available?
                </label>
                <textarea {...register('availableSupportSystems')} rows="2" className="input-field"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  What improvements would you recommend?
                </label>
                <textarea {...register('recommendedImprovements')} rows="2" className="input-field"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  How can students themselves help manage stress?
                </label>
                <textarea {...register('selfManagementTechniques')} rows="2" className="input-field"></textarea>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <button type="submit" disabled={isSubmitting} className="btn-primary px-8 py-3 text-lg">
              {isSubmitting ? 'Submitting...' : 'Submit Survey'}
            </button>
          </div>
        </form>
      </div>

      <ThankYouModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
};

export default SurveyForm;