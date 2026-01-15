import { useState } from 'react';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { InfoTooltip } from '../ui/info-tooltip';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';
import type { Compliance, AwardFormData } from '../../types/award';

interface ReviewComplianceProps {
  data: Compliance;
  onChange: (data: Compliance) => void;
  onValidate: (isValid: boolean) => void;
  formData: AwardFormData;
}

export function ReviewCompliance({ data, onChange, onValidate, formData }: ReviewComplianceProps) {
  const [localData, setLocalData] = useState(data);

  const updateField = (field: keyof Compliance, value: string) => {
    const updated = { ...localData, [field]: value };
    setLocalData(updated);
    onChange(updated);
    onValidate(true);
  };

  // Validation summary
  const getSummary = () => {
    const issues: string[] = [];
    const warnings: string[] = [];

    // Basic Info
    if (!formData.basicInfo.name) issues.push('Award name is required');
    if (!formData.basicInfo.description) issues.push('Award description is required');
    if (!formData.basicInfo.organization) issues.push('Organization is required');

    // Categories
    if (formData.categories.length === 0) warnings.push('No categories configured');

    // Rules
    if (formData.rules.maxVotesPerUser < 1) issues.push('Maximum votes per user must be at least 1');
    if (formData.rules.whoCanApply === 'specific' && formData.rules.nominees.length === 0) {
      issues.push('No nominees selected for specific nominee requirement');
    }
    if (formData.rules.votingType === 'private' && formData.rules.authorizedVoters.length === 0) {
      issues.push('No authorized voters selected for private voting');
    }

    // Qualifications
    if (!formData.qualifications.uniqueIdentifier.name) {
      warnings.push('Unique identifier not configured');
    }
    if (formData.qualifications.attachments.length === 0) {
      warnings.push('No required attachments configured');
    }

    // Timeline
    if (!formData.timeline.applicationStart) issues.push('Application start date is required');
    if (!formData.timeline.applicationEnd) issues.push('Application end date is required');
    if (!formData.timeline.votingStart) issues.push('Voting start date is required');
    if (!formData.timeline.votingEnd) issues.push('Voting end date is required');
    if (!formData.timeline.resultsAnnouncement) issues.push('Results announcement date is required');

    // Judging
    if ((formData.judging.type === 'judges-only' || formData.judging.type === 'hybrid') && 
        formData.judging.judges.length === 0) {
      issues.push('No judges assigned for judge-based evaluation');
    }

    return { issues, warnings };
  };

  const { issues, warnings } = getSummary();

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Review & Compliance</h2>
        <p className="mt-1 text-sm text-gray-600">
          Review your award configuration and add legal compliance information.
        </p>
      </div>

      {/* Configuration Summary */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-900">Configuration Summary</h3>
        
        {issues.length > 0 && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <h4 className="font-medium text-red-900">Critical Issues ({issues.length})</h4>
                <ul className="mt-2 space-y-1 text-sm text-red-700">
                  {issues.map((issue, index) => (
                    <li key={index}>• {issue}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {warnings.length > 0 && (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <h4 className="font-medium text-amber-900">Warnings ({warnings.length})</h4>
                <ul className="mt-2 space-y-1 text-sm text-amber-700">
                  {warnings.map((warning, index) => (
                    <li key={index}>• {warning}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {issues.length === 0 && warnings.length === 0 && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-green-900">Configuration Complete</h4>
                <p className="text-sm text-green-700 mt-1">
                  All required fields are filled and validated. You can proceed to publish.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4">
          <div className="p-4 bg-white border border-gray-200 rounded-lg">
            <p className="text-sm text-gray-600">Categories</p>
            <p className="text-2xl font-semibold text-gray-900 mt-1">{formData.categories.length}</p>
          </div>
          <div className="p-4 bg-white border border-gray-200 rounded-lg">
            <p className="text-sm text-gray-600">Required Attachments</p>
            <p className="text-2xl font-semibold text-gray-900 mt-1">
              {formData.qualifications.attachments.filter(a => a.mandatory).length}
            </p>
          </div>
          <div className="p-4 bg-white border border-gray-200 rounded-lg">
            <p className="text-sm text-gray-600">Judges Assigned</p>
            <p className="text-2xl font-semibold text-gray-900 mt-1">{formData.judging.judges.length}</p>
          </div>
          <div className="p-4 bg-white border border-gray-200 rounded-lg">
            <p className="text-sm text-gray-600">Voting Method</p>
            <p className="text-lg font-semibold text-gray-900 mt-1 capitalize">
              {formData.rules.votingMethod}
            </p>
          </div>
        </div>
      </div>

      {/* Compliance Documents */}
      <div className="space-y-6 pt-6 border-t border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Legal & Compliance</h3>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="terms">Terms and Conditions</Label>
            <InfoTooltip content="Legal terms that applicants must agree to before submitting their application." />
          </div>
          <Textarea
            id="terms"
            value={localData.termsAndConditions}
            onChange={(e) => updateField('termsAndConditions', e.target.value)}
            placeholder="Enter terms and conditions that applicants must accept..."
            rows={4}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="code-of-conduct">Code of Conduct</Label>
            <InfoTooltip content="Expected behavior and ethical standards for all participants." />
          </div>
          <Textarea
            id="code-of-conduct"
            value={localData.codeOfConduct}
            onChange={(e) => updateField('codeOfConduct', e.target.value)}
            placeholder="Define expected behavior and conduct rules..."
            rows={4}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="data-consent">Data Consent & Privacy</Label>
            <InfoTooltip content="How participant data will be collected, used, and protected." />
          </div>
          <Textarea
            id="data-consent"
            value={localData.dataConsent}
            onChange={(e) => updateField('dataConsent', e.target.value)}
            placeholder="Describe data collection, usage, and privacy policies..."
            rows={4}
          />
        </div>
      </div>

      <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
        <p className="text-sm text-gray-700">
          <strong>Note:</strong> These documents will be displayed to applicants and must be accepted 
          before submission. Ensure all legal requirements are met before publishing.
        </p>
      </div>
    </div>
  );
}
