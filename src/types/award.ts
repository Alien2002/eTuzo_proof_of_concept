export interface AwardFormData {
  basicInfo: BasicInfo;
  categories: Category[];
  rules: AwardRules;
  qualifications: Qualifications;
  timeline: Timeline;
  judging: Judging;
  notifications: Notifications;
  compliance: Compliance;
}

export interface BasicInfo {
  name: string;
  description: string;
  coverImage: string;
  awardType: 'annual' | 'quarterly' | 'one-time';
  organization: string;
  visibility: 'draft' | 'scheduled' | 'published';
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  order: number;
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  name: string;
  description: string;
  mandatory: boolean;
}

export interface AwardRules {
  whoCanApply: 'anyone' | 'specific';
  nominees: string[];
  votingType: 'public' | 'private';
  authorizedVoters: string[];
  maxVotesPerUser: number;
  votingMethod: 'single' | 'multiple' | 'ranked';
  eligibilityRestrictions: string;
  disqualificationConditions: string;
}

export interface Qualifications {
  uniqueIdentifier: {
    name: string;
    format: string;
    validationRules: {
      type: 'numeric' | 'text' | 'mixed';
      length: number;
      pattern: string;
    };
  };
  attachments: Attachment[];
}

export interface Attachment {
  id: string;
  name: string;
  formats: string[];
  mandatory: boolean;
  maxSize: number;
  allowMultiple: boolean;
}

export interface Timeline {
  applicationStart: string;
  applicationEnd: string;
  votingStart: string;
  votingEnd: string;
  judgingPeriod: string;
  resultsAnnouncement: string;
}

export interface Judging {
  type: 'public-only' | 'judges-only' | 'hybrid';
  judges: string[];
  scoringCriteria: ScoringCriterion[];
  minimumScore: number;
}

export interface ScoringCriterion {
  id: string;
  name: string;
  weight: number;
  maxScore: number;
}

export interface Notifications {
  applicationConfirmation: NotificationConfig;
  votingStart: NotificationConfig;
  votingReminder: NotificationConfig;
  resultsAnnouncement: NotificationConfig;
}

export interface NotificationConfig {
  enabled: boolean;
  template: string;
  channels: ('email' | 'in-app')[];
}

export interface Compliance {
  termsAndConditions: string;
  codeOfConduct: string;
  dataConsent: string;
}
