export type EducationLevel = 'SMA' | 'SMK' | 'D3' | 'S1';

export type SkillMasteryLevel =
  | 'Perlu Ditingkatkan'
  | 'Dasar'
  | 'Menengah'
  | 'Mahir';

export type EmploymentType =
  | 'Penuh Waktu'
  | 'Paruh Waktu'
  | 'Magang'
  | 'Kontrak';

export type VerificationStatus = 'Terverifikasi' | 'Menunggu Verifikasi';

export type ProgramStatus = 'Buka' | 'Segera' | 'Tutup';

export type ProgramCostType = 'Gratis' | 'Bersubsidi';

export type AssessmentCategoryId =
  | 'digital'
  | 'technical'
  | 'communication'
  | 'analytical'
  | 'leadership'
  | 'entrepreneurship';

export interface UserSkill {
  id: string;
  name: string;
  level: SkillMasteryLevel;
  source: 'self' | 'assessment';
}

export interface UserProfile {
  id: string;
  name: string;
  initials: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
  location: string;
  birthDate: string;
  educationLevel: EducationLevel;
  major: string;
  institution: string;
  graduationYear: string;
  experienceSummary: string;
  sectorInterest: string;
  consentAt: string;
  skills: UserSkill[];
}

export interface JobVacancy {
  id: string;
  title: string;
  company: string;
  companyInitials: string;
  location: string;
  employmentType: EmploymentType;
  educationMin: EducationLevel;
  relevantMajors: string[];
  noExperienceOk: boolean;
  salaryRange: string;
  sourceName: string;
  sourceUrl: string;
  postedAt: string;
  fetchedAt: string;
  deadline: string;
  verificationStatus: VerificationStatus;
  isActive: boolean;
  isHiddenByReport?: boolean;
  summary: string;
  qualifications: string[];
  requiredSkills: string[];
  recommendedCategory: AssessmentCategoryId;
}

export interface Question {
  id: string;
  categoryId: AssessmentCategoryId;
  skillTopic: string;
  text: string;
  options: {
    key: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  difficulty: 'Dasar' | 'Menengah' | 'Lanjut';
  isActive: boolean;
}

export interface AssessmentCategory {
  id: AssessmentCategoryId;
  title: string;
  subtitle: string;
  durationMinutes: number;
  questionCountDisplay: number;
  iconName: 'devices' | 'wrench' | 'message' | 'chart' | 'users' | 'briefcase';
}

export interface SkillBreakdown {
  skillTopic: string;
  score: number;
  level: SkillMasteryLevel;
}

export interface AssessmentAttempt {
  id: string;
  categoryId: AssessmentCategoryId;
  categoryTitle: string;
  completedAt: string;
  totalScore: number;
  masteryLevel: SkillMasteryLevel;
  correctCount: number;
  totalQuestions: number;
  breakdown: SkillBreakdown[];
  strengths: string[];
  skillGaps: string[];
  durationSecondsUsed: number;
}

export interface ActiveTestSession {
  categoryId: AssessmentCategoryId;
  startedAt: number;
  remainingSeconds: number;
  currentIndex: number;
  answers: Record<string, 'A' | 'B' | 'C' | 'D'>;
  questionIds: string[];
  lastSavedAt: string;
}

export interface TrainingProgram {
  id: string;
  tabType: 'pelatihan' | 'pemerintah';
  title: string;
  organizer: string;
  status: ProgramStatus;
  costType: ProgramCostType;
  format: 'Daring' | 'Luring' | 'Hybrid';
  location: string;
  difficulty: 'Dasar' | 'Menengah' | 'Lanjut';
  duration: string;
  registrationPeriod: string;
  verifiedAt: string;
  isVerified: boolean;
  needsRecheck?: boolean;
  tags: string[];
  description: string;
  requirements: string[];
  officialUrl: string;
  modules: {
    title: string;
    summary: string;
  }[];
}

export interface JobReport {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  reporterName: string;
  reason: string;
  detail: string;
  createdAt: string;
  status: 'Menunggu Tinjauan' | 'Ditindaklanjuti' | 'Ditolak';
}

export interface TrendDataset {
  id: string;
  region: 'Nasional' | 'Provinsi Lampung' | 'Kota Bandar Lampung';
  year: '2024' | '2025' | '2026';
  periodLabel: string;
  tptRate: number;
  tptDelta: string;
  tptNarrative: string;
  sourceCitation: string;
  isStaleWarning?: boolean;
  educationTpt: {
    level: string;
    rate: number;
    color: string;
  }[];
  sectorShare: {
    sector: string;
    share: number;
    growth: string;
    demandNote: string;
  }[];
}

export interface AuditLogEntry {
  id: string;
  adminName: string;
  action: string;
  entity: string;
  targetName: string;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  href: string;
}

export interface JobMatchResult {
  job: JobVacancy;
  score: number;
  category: 'Kecocokan Tinggi' | 'Sedang' | 'Rendah';
  reasons: string[];
  matchedSkills: string[];
  skillGaps: string[];
}

