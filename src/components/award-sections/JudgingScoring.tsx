import { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select } from '../ui/select';
import { UserSearch } from '../ui/user-search';
import { InfoTooltip } from '../ui/info-tooltip';
import { Plus, Trash2 } from 'lucide-react';
import type { Judging, ScoringCriterion } from '../../types/award';

interface JudgingScoringProps {
  data: Judging;
  onChange: (data: Judging) => void;
  onValidate: (isValid: boolean) => void;
}

export function JudgingScoring({ data, onChange, onValidate }: JudgingScoringProps) {
  const [localData, setLocalData] = useState(data);

  useEffect(() => {
    const isValid = 
      localData.type === 'public-only' ||
      (localData.judges.length > 0 && localData.scoringCriteria.length > 0);
    onValidate(isValid);
  }, [localData, onValidate]);

  const updateField = (field: keyof Judging, value: any) => {
    const updated = { ...localData, [field]: value };
    setLocalData(updated);
    onChange(updated);
  };

  const addCriterion = () => {
    const newCriterion: ScoringCriterion = {
      id: `crit-${Date.now()}`,
      name: '',
      weight: 1,
      maxScore: 10
    };
    updateField('scoringCriteria', [...localData.scoringCriteria, newCriterion]);
  };

  const updateCriterion = (id: string, field: keyof ScoringCriterion, value: any) => {
    const updated = localData.scoringCriteria.map(crit =>
      crit.id === id ? { ...crit, [field]: value } : crit
    );
    updateField('scoringCriteria', updated);
  };

  const deleteCriterion = (id: string) => {
    const updated = localData.scoringCriteria.filter(crit => crit.id !== id);
    updateField('scoringCriteria', updated);
  };

  const totalWeight = localData.scoringCriteria.reduce((sum, crit) => sum + crit.weight, 0);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Judging & Scoring</h2>
        <p className="mt-1 text-sm text-gray-600">
          Configure how entries will be evaluated and scored.
        </p>
      </div>

      <div className="space-y-6">
        {/* Judging Type */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="judging-type" required>
              Evaluation Method
            </Label>
            <InfoTooltip content="Choose how winners will be determined: public votes only, judge scoring only, or a combination of both." />
          </div>
          <Select
            id="judging-type"
            value={localData.type}
            onChange={(e) => updateField('type', e.target.value)}
          >
            <option value="public-only">Public Voting Only</option>
            <option value="judges-only">Judges Only</option>
            <option value="hybrid">Hybrid (Public + Judges)</option>
          </Select>
        </div>

        {/* Judge Selection */}
        {(localData.type === 'judges-only' || localData.type === 'hybrid') && (
          <div className="space-y-4 p-6 bg-indigo-50 border border-indigo-200 rounded-lg">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label required>Assign Judges</Label>
                <InfoTooltip content="Select users from the database who will evaluate and score entries." />
              </div>
              <UserSearch
                selectedUsers={localData.judges}
                onChange={(users) => updateField('judges', users)}
                placeholder="Search and select judges..."
              />
              <p className="text-xs text-indigo-700">
                {localData.judges.length} judge(s) assigned
              </p>
            </div>

            {/* Scoring Criteria */}
            <div className="space-y-4 pt-4 border-t border-indigo-200">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Scoring Criteria</Label>
                  <p className="text-xs text-gray-600 mt-1">Define what judges will evaluate</p>
                </div>
                <Button onClick={addCriterion} variant="outline" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Criterion
                </Button>
              </div>

              {localData.scoringCriteria.length > 0 && (
                <div className="space-y-3">
                  {localData.scoringCriteria.map((criterion, index) => (
                    <div key={criterion.id} className="bg-white border border-indigo-200 rounded-md p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-600">
                          Criterion {index + 1}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteCriterion(criterion.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="grid gap-3">
                        <div className="space-y-2">
                          <Label>Criterion Name</Label>
                          <Input
                            value={criterion.name}
                            onChange={(e) => updateCriterion(criterion.id, 'name', e.target.value)}
                            placeholder="e.g., Innovation, Impact, Feasibility"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-2">
                            <Label>Weight (%)</Label>
                            <Input
                              type="number"
                              min="0"
                              max="100"
                              value={criterion.weight}
                              onChange={(e) => updateCriterion(criterion.id, 'weight', parseFloat(e.target.value) || 0)}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Max Score</Label>
                            <Input
                              type="number"
                              min="1"
                              value={criterion.maxScore}
                              onChange={(e) => updateCriterion(criterion.id, 'maxScore', parseInt(e.target.value) || 10)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Weight Summary */}
                  <div className={`p-3 rounded-md ${
                    totalWeight === 100 
                      ? 'bg-green-50 border border-green-200' 
                      : 'bg-amber-50 border border-amber-200'
                  }`}>
                    <p className="text-sm">
                      Total Weight: <span className="font-semibold">{totalWeight}%</span>
                      {totalWeight !== 100 && (
                        <span className="ml-2 text-amber-700">
                          (Should total 100%)
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Minimum Score */}
            <div className="space-y-2 pt-4 border-t border-indigo-200">
              <div className="flex items-center gap-2">
                <Label htmlFor="min-score">Minimum Qualifying Score</Label>
                <InfoTooltip content="Entries below this score will not be considered for awards." />
              </div>
              <Input
                id="min-score"
                type="number"
                min="0"
                value={localData.minimumScore}
                onChange={(e) => updateField('minimumScore', parseFloat(e.target.value) || 0)}
                className="max-w-xs"
              />
            </div>
          </div>
        )}

        {localData.type === 'public-only' && (
          <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              This award uses public voting only. Winners will be determined solely by vote count.
              Configure voting rules in the "Rules" section.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
