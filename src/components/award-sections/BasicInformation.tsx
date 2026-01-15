import { useEffect, useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { TagInput } from '../ui/tag-input';
import { ImageUpload } from '../ui/image-upload';
import { InfoTooltip } from '../ui/info-tooltip';
import type { BasicInfo } from '../../types/award';

interface BasicInformationProps {
  data: BasicInfo;
  onChange: (data: BasicInfo) => void;
  onValidate: (isValid: boolean) => void;
}

export function BasicInformation({ data, onChange, onValidate }: BasicInformationProps) {
  const [localData, setLocalData] = useState(data);

  useEffect(() => {
    const isValid = Boolean(
      localData.name.trim() &&
      localData.description.trim() &&
      localData.organization.trim()
    );
    onValidate(isValid);
  }, [localData, onValidate]);

  const updateField = (field: keyof BasicInfo, value: any) => {
    const updated = { ...localData, [field]: value };
    setLocalData(updated);
    onChange(updated);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Basic Award Information</h2>
        <p className="mt-1 text-sm text-gray-600">
          Essential details about your award that will be displayed to the public.
        </p>
      </div>

      <div className="grid gap-6">
        {/* Award Name */}
        <div className="space-y-2">
          <Label htmlFor="award-name" required>
            Award Name
          </Label>
          <Input
            id="award-name"
            value={localData.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="e.g., Annual Innovation Excellence Award 2026"
            className="max-w-2xl"
          />
        </div>

        {/* Award Description */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="award-description" required>
              Award Description
            </Label>
            <InfoTooltip content="Provide a detailed description of the award's purpose, significance, and what makes it special." />
          </div>
          <Textarea
            id="award-description"
            value={localData.description}
            onChange={(e) => updateField('description', e.target.value)}
            placeholder="Describe the award's purpose, eligibility, and significance..."
            rows={6}
            className="max-w-3xl"
          />
          <p className="text-xs text-gray-500">{localData.description.length} characters</p>
        </div>

        {/* Cover Image */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="cover-image">Cover Image or Icon</Label>
            <InfoTooltip content="Upload a banner image or icon that represents this award. Recommended size: 1200x600px" />
          </div>
          <ImageUpload
            value={localData.coverImage}
            onChange={(url) => updateField('coverImage', url)}
          />
        </div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Award Type */}
          <div className="space-y-2">
            <Label htmlFor="award-type" required>
              Award Type
            </Label>
            <Select
              id="award-type"
              value={localData.awardType}
              onChange={(e) => updateField('awardType', e.target.value)}
            >
              <option value="annual">Annual</option>
              <option value="quarterly">Quarterly</option>
              <option value="one-time">One-Time</option>
            </Select>
          </div>

          {/* Visibility Status */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label htmlFor="visibility" required>
                Visibility Status
              </Label>
              <InfoTooltip content="Draft awards are only visible to admins. Scheduled awards will publish automatically. Published awards are live." />
            </div>
            <Select
              id="visibility"
              value={localData.visibility}
              onChange={(e) => updateField('visibility', e.target.value)}
            >
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="published">Published</option>
            </Select>
          </div>
        </div>

        {/* Organization */}
        <div className="space-y-2">
          <Label htmlFor="organization" required>
            Organizing Organization
          </Label>
          <Input
            id="organization"
            value={localData.organization}
            onChange={(e) => updateField('organization', e.target.value)}
            placeholder="e.g., Tech Innovation Foundation"
            className="max-w-2xl"
          />
        </div>

        {/* Tags */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="tags">Tags / Keywords</Label>
            <InfoTooltip content="Add keywords to help users find this award through search and filtering." />
          </div>
          <TagInput
            value={localData.tags}
            onChange={(tags) => updateField('tags', tags)}
            placeholder="Add tag and press Enter"
          />
        </div>
      </div>
    </div>
  );
}
