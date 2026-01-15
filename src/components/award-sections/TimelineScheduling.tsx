import { useEffect, useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { InfoTooltip } from '../ui/info-tooltip';
import { AlertCircle, CheckCircle } from 'lucide-react';
import type { Timeline } from '../../types/award';

interface TimelineSchedulingProps {
  data: Timeline;
  onChange: (data: Timeline) => void;
  onValidate: (isValid: boolean) => void;
}

export function TimelineScheduling({ data, onChange, onValidate }: TimelineSchedulingProps) {
  const [localData, setLocalData] = useState(data);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  useEffect(() => {
    validateTimeline();
  }, [localData]);

  const validateTimeline = () => {
    const errors: string[] = [];
    
    if (!localData.applicationStart || !localData.applicationEnd || 
        !localData.votingStart || !localData.votingEnd || 
        !localData.resultsAnnouncement) {
      errors.push('All required dates must be filled');
    }

    const appStart = new Date(localData.applicationStart);
    const appEnd = new Date(localData.applicationEnd);
    const voteStart = new Date(localData.votingStart);
    const voteEnd = new Date(localData.votingEnd);
    const results = new Date(localData.resultsAnnouncement);

    if (appEnd <= appStart) {
      errors.push('Application end date must be after start date');
    }

    if (voteStart < appEnd) {
      errors.push('Voting should start after applications close');
    }

    if (voteEnd <= voteStart) {
      errors.push('Voting end date must be after start date');
    }

    if (results < voteEnd) {
      errors.push('Results announcement must be after voting ends');
    }

    if (localData.judgingPeriod) {
      const judging = new Date(localData.judgingPeriod);
      if (judging < voteEnd) {
        errors.push('Judging period should be after voting ends');
      }
    }

    setValidationErrors(errors);
    onValidate(errors.length === 0);
  };

  const updateField = (field: keyof Timeline, value: string) => {
    const updated = { ...localData, [field]: value };
    setLocalData(updated);
    onChange(updated);
  };

  const timelineFields = [
    {
      id: 'applicationStart',
      label: 'Application Start Date',
      required: true,
      tooltip: 'When applicants can begin submitting applications'
    },
    {
      id: 'applicationEnd',
      label: 'Application End Date',
      required: true,
      tooltip: 'Final deadline for application submissions'
    },
    {
      id: 'votingStart',
      label: 'Voting Start Date',
      required: true,
      tooltip: 'When voting opens to the public or authorized voters'
    },
    {
      id: 'votingEnd',
      label: 'Voting End Date',
      required: true,
      tooltip: 'Final deadline for voting'
    },
    {
      id: 'judgingPeriod',
      label: 'Judging Period',
      required: false,
      tooltip: 'Optional: Time allocated for judges to review and score entries'
    },
    {
      id: 'resultsAnnouncement',
      label: 'Results Announcement Date',
      required: true,
      tooltip: 'When winners will be publicly announced'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Timeline & Scheduling</h2>
        <p className="mt-1 text-sm text-gray-600">
          Define the complete lifecycle of your award from application to announcement.
        </p>
      </div>

      {/* Validation Status */}
      {validationErrors.length > 0 && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-red-900">Timeline Validation Issues</h4>
              <ul className="mt-2 space-y-1 text-sm text-red-700">
                {validationErrors.map((error, index) => (
                  <li key={index}>• {error}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {validationErrors.length === 0 && localData.applicationStart && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-green-900">Timeline Validated</h4>
              <p className="text-sm text-green-700 mt-1">All dates are properly sequenced</p>
            </div>
          </div>
        </div>
      )}

      {/* Timeline Fields */}
      <div className="space-y-6">
        {timelineFields.map((field) => (
          <div key={field.id} className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor={field.id} required={field.required}>
                {field.label}
              </Label>
              <InfoTooltip content={field.tooltip} />
            </div>
            <Input
              id={field.id}
              type="datetime-local"
              value={localData[field.id as keyof Timeline]}
              onChange={(e) => updateField(field.id as keyof Timeline, e.target.value)}
              className="max-w-md"
            />
          </div>
        ))}
      </div>

      {/* Visual Timeline Preview */}
      {localData.applicationStart && localData.resultsAnnouncement && (
        <div className="mt-8 p-6 bg-gray-50 border border-gray-200 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Timeline Overview</h3>
          <div className="space-y-3">
            {[
              { label: 'Applications Open', date: localData.applicationStart, color: 'blue' },
              { label: 'Applications Close', date: localData.applicationEnd, color: 'blue' },
              { label: 'Voting Opens', date: localData.votingStart, color: 'green' },
              { label: 'Voting Closes', date: localData.votingEnd, color: 'green' },
              ...(localData.judgingPeriod ? [{ label: 'Judging Period', date: localData.judgingPeriod, color: 'purple' }] : []),
              { label: 'Results Announced', date: localData.resultsAnnouncement, color: 'amber' }
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full bg-${item.color}-500`} />
                <span className="text-sm font-medium text-gray-700 min-w-[160px]">{item.label}</span>
                <span className="text-sm text-gray-600">
                  {new Date(item.date).toLocaleString('en-US', {
                    dateStyle: 'medium',
                    timeStyle: 'short'
                  })}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
