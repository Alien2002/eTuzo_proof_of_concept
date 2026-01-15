import { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select } from '../ui/select';
import { InfoTooltip } from '../ui/info-tooltip';
import { Plus, Trash2 } from 'lucide-react';
import type { Qualifications, Attachment } from '../../types/award';

interface QualificationsEligibilityProps {
  data: Qualifications;
  onChange: (data: Qualifications) => void;
  onValidate: (isValid: boolean) => void;
}

export function QualificationsEligibility({ data, onChange, onValidate }: QualificationsEligibilityProps) {
  const [localData, setLocalData] = useState(data);
  const [formatPreview, setFormatPreview] = useState('');

  useEffect(() => {
    const isValid = Boolean(
      localData.uniqueIdentifier.name.trim() &&
      localData.uniqueIdentifier.format.trim()
    );
    onValidate(isValid);
  }, [localData, onValidate]);

  useEffect(() => {
    generateFormatPreview();
  }, [localData.uniqueIdentifier]);

  const updateIdentifier = (field: string, value: any) => {
    const updated = {
      ...localData,
      uniqueIdentifier: {
        ...localData.uniqueIdentifier,
        [field]: value
      }
    };
    setLocalData(updated);
    onChange(updated);
  };

  const updateValidationRule = (field: string, value: any) => {
    const updated = {
      ...localData,
      uniqueIdentifier: {
        ...localData.uniqueIdentifier,
        validationRules: {
          ...localData.uniqueIdentifier.validationRules,
          [field]: value
        }
      }
    };
    setLocalData(updated);
    onChange(updated);
  };

  const generateFormatPreview = () => {
    const { validationRules } = localData.uniqueIdentifier;
    let preview = '';

    if (validationRules.type === 'numeric') {
      preview = '0'.repeat(validationRules.length || 5);
    } else if (validationRules.type === 'text') {
      preview = 'X'.repeat(validationRules.length || 5);
    } else if (validationRules.type === 'mixed' && validationRules.pattern) {
      preview = validationRules.pattern;
    }

    setFormatPreview(preview || 'No format defined');
  };

  const addAttachment = () => {
    const newAttachment: Attachment = {
      id: `att-${Date.now()}`,
      name: '',
      formats: [],
      mandatory: true,
      maxSize: 10,
      allowMultiple: false
    };
    const updated = {
      ...localData,
      attachments: [...localData.attachments, newAttachment]
    };
    setLocalData(updated);
    onChange(updated);
  };

  const updateAttachment = (id: string, field: keyof Attachment, value: any) => {
    const updated = {
      ...localData,
      attachments: localData.attachments.map(att =>
        att.id === id ? { ...att, [field]: value } : att
      )
    };
    setLocalData(updated);
    onChange(updated);
  };

  const deleteAttachment = (id: string) => {
    const updated = {
      ...localData,
      attachments: localData.attachments.filter(att => att.id !== id)
    };
    setLocalData(updated);
    onChange(updated);
  };

  const toggleFormat = (attachmentId: string, format: string) => {
    const attachment = localData.attachments.find(att => att.id === attachmentId);
    if (!attachment) return;

    const formats = attachment.formats.includes(format)
      ? attachment.formats.filter(f => f !== format)
      : [...attachment.formats, format];

    updateAttachment(attachmentId, 'formats', formats);
  };

  const commonFormats = ['.pdf', '.doc', '.docx', '.jpg', '.png', '.mp3', '.mp4', '.zip'];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Qualifications & Eligibility</h2>
        <p className="mt-1 text-sm text-gray-600">
          Define unique identifiers and required attachments for applications.
        </p>
      </div>

      {/* Unique Identifier */}
      <div className="space-y-4 p-6 bg-purple-50 border border-purple-200 rounded-lg">
        <h3 className="text-lg font-medium text-gray-900">Unique Identifier</h3>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="identifier-name" required>
              Identifier Name
            </Label>
            <Input
              id="identifier-name"
              value={localData.uniqueIdentifier.name}
              onChange={(e) => updateIdentifier('name', e.target.value)}
              placeholder="e.g., Student ID, Employee Number, License Number"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="identifier-type" required>
              Format Type
            </Label>
            <Select
              id="identifier-type"
              value={localData.uniqueIdentifier.validationRules.type}
              onChange={(e) => updateValidationRule('type', e.target.value)}
            >
              <option value="numeric">Numeric Only</option>
              <option value="text">Text Only</option>
              <option value="mixed">Mixed (Custom Pattern)</option>
            </Select>
          </div>

          {localData.uniqueIdentifier.validationRules.type !== 'mixed' && (
            <div className="space-y-2">
              <Label htmlFor="identifier-length">
                {localData.uniqueIdentifier.validationRules.type === 'numeric' ? 'Digit Count' : 'Character Length'}
              </Label>
              <Input
                id="identifier-length"
                type="number"
                min="1"
                value={localData.uniqueIdentifier.validationRules.length}
                onChange={(e) => updateValidationRule('length', parseInt(e.target.value) || 0)}
              />
            </div>
          )}

          {localData.uniqueIdentifier.validationRules.type === 'mixed' && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor="identifier-pattern">Custom Pattern</Label>
                <InfoTooltip content="Define the exact pattern. Use X for letters, 0 for numbers. Example: XX000-0000" />
              </div>
              <Input
                id="identifier-pattern"
                value={localData.uniqueIdentifier.validationRules.pattern}
                onChange={(e) => updateValidationRule('pattern', e.target.value)}
                placeholder="e.g., XX000-0000 or AAA-000-BBB"
              />
            </div>
          )}

          <div className="p-3 bg-white border border-purple-300 rounded-md">
            <p className="text-sm text-gray-600 mb-1">Format Preview:</p>
            <p className="font-mono text-lg text-purple-700">{formatPreview}</p>
          </div>
        </div>
      </div>

      {/* Required Attachments */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Required Attachments</h3>
            <p className="text-sm text-gray-600">Specify documents or files applicants must submit</p>
          </div>
          <Button onClick={addAttachment} variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            Add Attachment
          </Button>
        </div>

        <div className="space-y-3">
          {localData.attachments.map((attachment, index) => (
            <div key={attachment.id} className="border border-gray-200 rounded-lg p-4 bg-white space-y-4">
              <div className="flex items-start justify-between">
                <span className="text-sm font-medium text-gray-500">Attachment {index + 1}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteAttachment(attachment.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Attachment Name</Label>
                  <Input
                    value={attachment.name}
                    onChange={(e) => updateAttachment(attachment.id, 'name', e.target.value)}
                    placeholder="e.g., Resume, Portfolio, Video Pitch"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Maximum File Size (MB)</Label>
                  <Input
                    type="number"
                    min="1"
                    value={attachment.maxSize}
                    onChange={(e) => updateAttachment(attachment.id, 'maxSize', parseInt(e.target.value) || 10)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Accepted Formats</Label>
                <div className="flex flex-wrap gap-2">
                  {commonFormats.map(format => (
                    <button
                      key={format}
                      type="button"
                      onClick={() => toggleFormat(attachment.id, format)}
                      className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                        attachment.formats.includes(format)
                          ? 'bg-blue-100 border-blue-300 text-blue-700'
                          : 'bg-gray-50 border-gray-300 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {format}
                    </button>
                  ))}
                </div>
                {attachment.formats.length === 0 && (
                  <p className="text-xs text-red-600">Select at least one format</p>
                )}
              </div>

              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={attachment.mandatory}
                    onChange={(e) => updateAttachment(attachment.id, 'mandatory', e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <span className="text-sm text-gray-700">Mandatory</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={attachment.allowMultiple}
                    onChange={(e) => updateAttachment(attachment.id, 'allowMultiple', e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <span className="text-sm text-gray-700">Allow Multiple Files</span>
                </label>
              </div>
            </div>
          ))}

          {localData.attachments.length === 0 && (
            <div className="text-center py-8 text-gray-500 border border-dashed border-gray-300 rounded-lg">
              No attachments configured. Click "Add Attachment" to get started.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
