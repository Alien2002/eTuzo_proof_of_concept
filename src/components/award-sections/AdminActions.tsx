import { Button } from '../ui/button';
import { Save, Eye, Calendar, Upload, AlertCircle } from 'lucide-react';
import type { AwardFormData } from '../../types/award';

interface AdminActionsProps {
  formData: AwardFormData;
  validationStatus: Record<string, boolean>;
  onSaveDraft: () => void;
  onPreview: () => void;
  onSchedule: () => void;
  onPublish: () => void;
}

export function AdminActions({
  formData,
  validationStatus,
  onSaveDraft,
  onPreview,
  onSchedule,
  onPublish
}: AdminActionsProps) {
  const hasIssues = !validationStatus.basic || !validationStatus.rules || 
                    !validationStatus.qualifications || !validationStatus.timeline;

  const canPublish = Object.values(validationStatus).every(v => v);

  return (
    <div className="sticky bottom-0 mt-8 bg-white border-t border-gray-200 shadow-lg rounded-t-lg">
      <div className="px-8 py-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex-1">
            {hasIssues ? (
              <div className="flex items-start gap-2 text-amber-700">
                <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Configuration incomplete</p>
                  <p className="text-sm text-amber-600">
                    Please complete all required sections before publishing
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-green-700">
                <p className="font-medium">Ready to publish</p>
                <p className="text-sm text-green-600">
                  All validations passed. Review and publish your award.
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={onSaveDraft}
              className="flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save Draft
            </Button>

            <Button
              variant="outline"
              onClick={onPreview}
              className="flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              Preview
            </Button>

            <Button
              variant="outline"
              onClick={onSchedule}
              disabled={hasIssues}
              className="flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Schedule
            </Button>

            <Button
              onClick={onPublish}
              disabled={!canPublish}
              className={`flex items-center gap-2 ${
                canPublish
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Upload className="w-4 h-4" />
              Publish Award
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
