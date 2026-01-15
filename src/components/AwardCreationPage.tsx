import { useState, useCallback, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { BasicInformation } from './award-sections/BasicInformation';
import { CategoriesConfiguration } from './award-sections/CategoriesConfiguration';
import { AwardRules } from './award-sections/AwardRules';
import { QualificationsEligibility } from './award-sections/QualificationsEligibility';
import { TimelineScheduling } from './award-sections/TimelineScheduling';
import { JudgingScoring } from './award-sections/JudgingScoring';
import { NotificationsCommunication } from './award-sections/NotificationsCommunication';
import { ReviewCompliance } from './award-sections/ReviewCompliance';
import { AdminActions } from './award-sections/AdminActions';
import { AlertCircle, Check } from 'lucide-react';
import type { AwardFormData } from '../types/award';

export function AwardCreationPage() {
  const [formData, setFormData] = useState<AwardFormData>({
    basicInfo: {
      name: '',
      description: '',
      coverImage: '',
      awardType: 'annual',
      organization: '',
      visibility: 'draft',
      tags: []
    },
    categories: [],
    rules: {
      whoCanApply: 'anyone',
      nominees: [],
      votingType: 'public',
      authorizedVoters: [],
      maxVotesPerUser: 1,
      votingMethod: 'single',
      eligibilityRestrictions: '',
      disqualificationConditions: ''
    },
    qualifications: {
      uniqueIdentifier: {
        name: '',
        format: '',
        validationRules: {
          type: 'numeric',
          length: 0,
          pattern: ''
        }
      },
      attachments: []
    },
    timeline: {
      applicationStart: '',
      applicationEnd: '',
      votingStart: '',
      votingEnd: '',
      judgingPeriod: '',
      resultsAnnouncement: ''
    },
    judging: {
      type: 'public-only',
      judges: [],
      scoringCriteria: [],
      minimumScore: 0
    },
    notifications: {
      applicationConfirmation: { enabled: true, template: '', channels: ['email'] },
      votingStart: { enabled: true, template: '', channels: ['email', 'in-app'] },
      votingReminder: { enabled: false, template: '', channels: ['email'] },
      resultsAnnouncement: { enabled: true, template: '', channels: ['email', 'in-app'] }
    },
    compliance: {
      termsAndConditions: '',
      codeOfConduct: '',
      dataConsent: ''
    }
  });

  const [activeTab, setActiveTab] = useState('basic');
  const [validationStatus, setValidationStatus] = useState<Record<string, boolean>>({
    basic: false,
    categories: false,
    rules: false,
    qualifications: false,
    timeline: false,
    judging: true,
    notifications: true,
    compliance: true
  });

  const updateFormData = useCallback((section: keyof AwardFormData, data: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: data
    }));
  }, []);

  const updateValidation = useCallback((section: string, isValid: boolean) => {
    setValidationStatus(prev => ({
      ...prev,
      [section]: isValid
    }));
  }, []);

  const tabs = [
    { id: 'basic', label: 'Basic Info', component: BasicInformation, dataKey: 'basicInfo' as keyof AwardFormData },
    { id: 'categories', label: 'Categories', component: CategoriesConfiguration, dataKey: 'categories' as keyof AwardFormData },
    { id: 'rules', label: 'Rules', component: AwardRules, dataKey: 'rules' as keyof AwardFormData },
    { id: 'qualifications', label: 'Qualifications', component: QualificationsEligibility, dataKey: 'qualifications' as keyof AwardFormData },
    { id: 'timeline', label: 'Timeline', component: TimelineScheduling, dataKey: 'timeline' as keyof AwardFormData },
    { id: 'judging', label: 'Judging', component: JudgingScoring, dataKey: 'judging' as keyof AwardFormData },
    { id: 'notifications', label: 'Notifications', component: NotificationsCommunication, dataKey: 'notifications' as keyof AwardFormData },
    { id: 'compliance', label: 'Review', component: ReviewCompliance, dataKey: 'compliance' as keyof AwardFormData }
  ];

  // Create stable memoized callbacks for each tab
  const changeHandlers = useMemo(() => ({
    basicInfo: (data: any) => updateFormData('basicInfo', data),
    categories: (data: any) => updateFormData('categories', data),
    rules: (data: any) => updateFormData('rules', data),
    qualifications: (data: any) => updateFormData('qualifications', data),
    timeline: (data: any) => updateFormData('timeline', data),
    judging: (data: any) => updateFormData('judging', data),
    notifications: (data: any) => updateFormData('notifications', data),
    compliance: (data: any) => updateFormData('compliance', data)
  }), [updateFormData]);

  const validateHandlers = useMemo(() => ({
    basic: (isValid: boolean) => updateValidation('basic', isValid),
    categories: (isValid: boolean) => updateValidation('categories', isValid),
    rules: (isValid: boolean) => updateValidation('rules', isValid),
    qualifications: (isValid: boolean) => updateValidation('qualifications', isValid),
    timeline: (isValid: boolean) => updateValidation('timeline', isValid),
    judging: (isValid: boolean) => updateValidation('judging', isValid),
    notifications: (isValid: boolean) => updateValidation('notifications', isValid),
    compliance: (isValid: boolean) => updateValidation('compliance', isValid)
  }), [updateValidation]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 mb-6 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-semibold text-gray-900">Create New Award</h1>
          <p className="mt-2 text-sm text-gray-600 mb-3">
            Configure and publish awards to your platform. Complete all required sections before publishing.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8 mt-2">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6 mb-4">
          {/* Tab Navigation */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-2 mt-2">
            <TabsList className="w-full flex gap-2">
              {tabs.map(tab => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="relative data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                >
                  <span className="flex items-center gap-2">
                    {tab.label}
                    {validationStatus[tab.id] ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-500" />
                    )}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mt-4">
            {tabs.map(({ id, component: Component, dataKey }) => (
              <TabsContent key={id} value={id} className="p-8">
                <Component
                  data={formData[dataKey] as any}
                  onChange={changeHandlers[dataKey]}
                  onValidate={validateHandlers[id as keyof typeof validateHandlers]}
                  formData={formData}
                />
              </TabsContent>
            ))}
          </div>
        </Tabs>

        {/* Admin Actions - Always Visible */}
        <div className='mb-3 mt-3 h-fit'>
          <AdminActions
            formData={formData}
            validationStatus={validationStatus}
            onSaveDraft={() => console.log('Save draft', formData)}
            onPreview={() => console.log('Preview', formData)}
            onSchedule={() => console.log('Schedule', formData)}
            onPublish={() => console.log('Publish', formData)}
          />

        </div>
      </div>
    </div>
  );
}