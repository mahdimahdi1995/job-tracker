export enum ApplicationStatus {
  Applied = 0,
  PhoneScreen = 1,
  InterviewScheduled = 2,
  TechnicalInterview = 3,
  OfferReceived = 4,
  Rejected = 5,
  Withdrawn = 6
}

export interface JobApplication {
  id: number;
  companyName: string;
  jobTitle: string;
  applicationDate: string;
  status: ApplicationStatus;
  notes?: string;
  jobUrl?: string;
  updatedAt: string;
}

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  [ApplicationStatus.Applied]: 'Applied',
  [ApplicationStatus.PhoneScreen]: 'Phone Screen',
  [ApplicationStatus.InterviewScheduled]: 'Interview Scheduled',
  [ApplicationStatus.TechnicalInterview]: 'Technical Interview',
  [ApplicationStatus.OfferReceived]: 'Offer Received',
  [ApplicationStatus.Rejected]: 'Rejected',
  [ApplicationStatus.Withdrawn]: 'Withdrawn',
};

export const STATUS_COLORS: Record<ApplicationStatus, string> = {
  [ApplicationStatus.Applied]: '#607d8b',
  [ApplicationStatus.PhoneScreen]: '#2196f3',
  [ApplicationStatus.InterviewScheduled]: '#9c27b0',
  [ApplicationStatus.TechnicalInterview]: '#ff9800',
  [ApplicationStatus.OfferReceived]: '#4caf50',
  [ApplicationStatus.Rejected]: '#f44336',
  [ApplicationStatus.Withdrawn]: '#9e9e9e',
};
