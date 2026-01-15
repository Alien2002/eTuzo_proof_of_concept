import { useEffect, useState } from 'react';
import { Label } from '../ui/label';
import { Select } from '../ui/select';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { UserSearch } from '../ui/user-search';
import { InfoTooltip } from '../ui/info-tooltip';
import type { AwardRules } from '../../types/award';

interface AwardRulesProps {
  data: AwardRules;
  onChange: (data: AwardRules) => void;
  onValidate: (isValid: boolean) => void;
}

export function AwardRules({ data, onChange, onValidate }: AwardRulesProps) {
  const [localData, setLocalData] = useState(data);

  useEffect(() => {
    const isValid = Boolean(
      localData.maxVotesPerUser > 0 &&
      (localData.whoCanApply === 'anyone' || localData.nominees.length > 0) &&
      (localData.votingType === 'public' || localData.authorizedVoters.length > 0)
    );
    onValidate(isValid);
  }, [localData, onValidate]);

  const updateField = (field: keyof AwardRules, value: any) => {
    const updated = { ...localData, [field]: value };
    setLocalData(updated);
    onChange(updated);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Rules of the Award</h2>
        <p className="mt-1 text-sm text-gray-600">
          Define who can apply, voting rules, and eligibility criteria.
        </p>
      </div>

      <div className="space-y-6">
        {/* Who Can Apply */}
        <div className="space-y-4 p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <div>
            <Label htmlFor="who-can-apply" required>
              Who Can Apply
            </Label>
            <Select
              id="who-can-apply"
              value={localData.whoCanApply}
              onChange={(e) => updateField('whoCanApply', e.target.value)}
              className="mt-2"
            >
              <option value="anyone">Anyone</option>
              <option value="specific">Specific Nominees Only</option>
            </Select>
          </div>

          {localData.whoCanApply === 'specific' && (
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2">
                <Label>Nominees</Label>
                <InfoTooltip content="Select users from the database who are eligible to apply for this award." />
              </div>
              <UserSearch
                selectedUsers={localData.nominees}
                onChange={(users) => updateField('nominees', users)}
                placeholder="Search and select nominees..."
              />
              <p className="text-xs text-blue-700">
                {localData.nominees.length} nominee(s) selected
              </p>
            </div>
          )}
        </div>

        {/* Voting Configuration */}
        <div className="space-y-4 p-6 bg-green-50 border border-green-200 rounded-lg">
          <div>
            <Label htmlFor="voting-type" required>
              Voting Configuration
            </Label>
            <Select
              id="voting-type"
              value={localData.votingType}
              onChange={(e) => updateField('votingType', e.target.value)}
              className="mt-2"
            >
              <option value="public">Public Voting</option>
              <option value="private">Private Voting</option>
            </Select>
          </div>

          {localData.votingType === 'private' && (
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2">
                <Label>Authorized Voters</Label>
                <InfoTooltip content="Select users from the database who are authorized to vote on this award." />
              </div>
              <UserSearch
                selectedUsers={localData.authorizedVoters}
                onChange={(users) => updateField('authorizedVoters', users)}
                placeholder="Search and select authorized voters..."
              />
              <p className="text-xs text-green-700">
                {localData.authorizedVoters.length} authorized voter(s) selected
              </p>
            </div>
          )}

          {/* Voting Method */}
          <div className="grid md:grid-cols-2 gap-4 pt-2">
            <div className="space-y-2">
              <Label htmlFor="voting-method" required>
                Voting Method
              </Label>
              <Select
                id="voting-method"
                value={localData.votingMethod}
                onChange={(e) => updateField('votingMethod', e.target.value)}
              >
                <option value="single">Single Choice</option>
                <option value="multiple">Multiple Choice</option>
                <option value="ranked">Ranked Choice</option>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="max-votes" required>
                Maximum Votes per User
              </Label>
              <Input
                id="max-votes"
                type="number"
                min="1"
                value={localData.maxVotesPerUser}
                onChange={(e) => updateField('maxVotesPerUser', parseInt(e.target.value) || 1)}
              />
            </div>
          </div>
        </div>

        {/* Eligibility Restrictions */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="eligibility">Eligibility Restrictions</Label>
            <InfoTooltip content="Specify any additional requirements or restrictions for eligibility." />
          </div>
          <Textarea
            id="eligibility"
            value={localData.eligibilityRestrictions}
            onChange={(e) => updateField('eligibilityRestrictions', e.target.value)}
            placeholder="e.g., Must be an active member for at least 6 months..."
            rows={3}
          />
        </div>

        {/* Disqualification Conditions */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="disqualification">Disqualification Conditions</Label>
            <InfoTooltip content="Define conditions that would result in automatic disqualification." />
          </div>
          <Textarea
            id="disqualification"
            value={localData.disqualificationConditions}
            onChange={(e) => updateField('disqualificationConditions', e.target.value)}
            placeholder="e.g., Violation of code of conduct, incomplete submissions..."
            rows={3}
          />
        </div>
      </div>
    </div>
  );
}
