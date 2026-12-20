'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  ActiveTestSession,
  AssessmentAttempt,
  AssessmentCategoryId,
  AuditLogEntry,
  JobReport,
  JobVacancy,
  NotificationItem,
  Question,
  SkillBreakdown,
  TrainingProgram,
  TrendDataset,
  UserProfile,
  UserSkill,
  VerificationStatus,
} from '@/types';
import {
  ASSESSMENT_CATEGORIES,
  DEFAULT_USER_PROFILE,
  INITIAL_AUDIT_LOGS,
  INITIAL_JOBS,
  INITIAL_NOTIFICATIONS,
  INITIAL_QUESTIONS,
  INITIAL_REPORTS,
  INITIAL_TEST_HISTORY,
  INITIAL_TRAININGS,
  TREND_DATASETS,
} from '@/data/mockData';
import { scoreToMasteryLevel } from '@/lib/matching';

const STORAGE_KEY = 'growcareer_app_state_v1';

export interface ToastItem {
  id: string;
  message: string;
  tone: 'info' | 'success' | 'warning' | 'error';
}

interface PersistedState {
  authMode: 'authenticated' | 'guest' | 'admin';
  user: UserProfile | null;
  jobs: JobVacancy[];
  savedJobIds: string[];
  dismissedJobIds: string[];
  questions: Question[];
  testHistory: AssessmentAttempt[];
  activeTestSession: ActiveTestSession | null;
  lastAttemptId: string | null;
  trainings: TrainingProgram[];
  reports: JobReport[];
  trends: TrendDataset[];
  auditLogs: AuditLogEntry[];
  notifications: NotificationItem[];
  applicationClicks: Record<string, number>;
}

const DEFAULT_STATE: PersistedState = {
  authMode: 'guest',
  user: DEFAULT_USER_PROFILE,
  jobs: INITIAL_JOBS,
  savedJobIds: ['job-1', 'job-3'],
  dismissedJobIds: [],
  questions: INITIAL_QUESTIONS,
  testHistory: INITIAL_TEST_HISTORY,
  activeTestSession: null,
  lastAttemptId: INITIAL_TEST_HISTORY[1].id,
  trainings: INITIAL_TRAININGS,
  reports: INITIAL_REPORTS,
  trends: TREND_DATASETS,
  auditLogs: INITIAL_AUDIT_LOGS,
  notifications: INITIAL_NOTIFICATIONS,
  applicationClicks: {},
};

interface RegisterPayload {
  name: string;
  email: string;
  phone?: string;
  educationLevel?: UserProfile['educationLevel'];
  major?: string;
  location?: string;
}

interface AppContextValue extends PersistedState {
  hydrated: boolean;
  toasts: ToastItem[];
  showToast: (message: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
  loginAsUser: (identifier: string) => void;
  loginAsAdmin: (username: string, password: string) => boolean;
  continueAsGuest: () => void;
  registerUser: (payload: RegisterPayload) => void;
  logout: () => void;
  deleteAccount: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  addUserSkill: (name: string, level: UserSkill['level']) => void;
  removeUserSkill: (skillId: string) => void;
  toggleSaveJob: (jobId: string) => void;
  dismissRecommendation: (jobId: string) => void;
  restoreDismissedRecommendations: () => void;
  recordApplicationClick: (jobId: string) => void;
  submitJobReport: (jobId: string, reason: string, detail: string) => boolean;
  startAssessment: (categoryId: AssessmentCategoryId, forceNew?: boolean) => void;
  saveTestAnswer: (questionId: string, key: 'A' | 'B' | 'C' | 'D') => void;
  setTestQuestionIndex: (index: number) => void;
  tickTestTimer: () => void;
  abandonActiveTest: () => void;
  submitActiveTest: () => AssessmentAttempt | null;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  // Admin operations
  addJob: (job: Omit<JobVacancy, 'id' | 'postedAt' | 'fetchedAt'>) => void;
  updateJobVerification: (jobId: string, status: VerificationStatus) => void;
  deleteJob: (jobId: string) => void;
  addQuestion: (q: Omit<Question, 'id'>) => void;
  toggleQuestionActive: (questionId: string) => void;
  addTraining: (t: Omit<TrainingProgram, 'id' | 'verifiedAt'>) => void;
  resolveReport: (reportId: string, status: JobReport['status'], hideJob?: boolean) => void;
  updateTrendRate: (trendId: string, tptRate: number, narrative: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function getTodayIdDate(): string {
  return new Date().toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function getCurrentTimestampId(): string {
  const now = new Date();
  const dateStr = now.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const timeStr = now.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  return `${dateStr} • ${timeStr} WIB`;
}

function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'GC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        setState((prev) => ({
          ...prev,
          ...parsed,
          jobs: parsed.jobs && parsed.jobs.length > 0 ? parsed.jobs : prev.jobs,
          questions:
            parsed.questions && parsed.questions.length > 0
              ? [
                  ...parsed.questions,
                  ...INITIAL_QUESTIONS.filter(
                    (initQ) => !parsed.questions!.some((pq) => pq.id === initQ.id)
                  ),
                ]
              : prev.questions,
          trainings:
            parsed.trainings && parsed.trainings.length > 0
              ? parsed.trainings
              : prev.trainings,
          trends:
            parsed.trends && parsed.trends.length > 0 ? parsed.trends : prev.trends,
        }));
      }
    } catch {
      // Fallback safely to default state
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [state, hydrated]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, tone: ToastItem['tone'] = 'info') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const appendAudit = (
    prev: PersistedState,
    action: string,
    entity: string,
    targetName: string
  ): AuditLogEntry[] => [
    {
      id: `log-${Date.now()}`,
      adminName: 'Admin Kurasi',
      action,
      entity,
      targetName,
      timestamp: getCurrentTimestampId(),
    },
    ...prev.auditLogs,
  ];

  const loginAsUser = useCallback(
    (identifier: string) => {
      const cleanId = identifier.trim();
      setState((prev) => {
        const existingUser = prev.user ?? DEFAULT_USER_PROFILE;
        const isEmail = cleanId.includes('@');
        const updatedName =
          cleanId && !isEmail && !/^\d+$/.test(cleanId)
            ? cleanId
            : existingUser.name;

        return {
          ...prev,
          authMode: 'authenticated',
          user: {
            ...existingUser,
            name: updatedName,
            initials: computeInitials(updatedName),
            email: isEmail ? cleanId : existingUser.email,
            phone: !isEmail && /^\d+$/.test(cleanId) ? cleanId : existingUser.phone,
            role: 'user',
          },
        };
      });
      showToast('Selamat datang kembali di GrowCareer!', 'success');
    },
    [showToast]
  );

  const loginAsAdmin = useCallback(
    (username: string, password: string): boolean => {
      const normalizedUser = username.trim().toLowerCase();
      if (normalizedUser !== 'gcadmin.email.com' || password !== 'growtoblow') {
        showToast('Username admin atau sandi salah.', 'error');
        return false;
      }
      setState((prev) => ({
        ...prev,
        authMode: 'admin',
        user: {
          ...(prev.user ?? DEFAULT_USER_PROFILE),
          name: 'Admin Kurasi',
          initials: 'AD',
          email: 'GCadmin.email.com',
          role: 'admin',
        },
      }));
      showToast('Berhasil masuk ke Portal Admin Internal.', 'success');
      return true;
    },
    [showToast]
  );

  const continueAsGuest = useCallback(() => {
    setState((prev) => ({
      ...prev,
      authMode: 'guest',
    }));
    showToast('Mode Tamu aktif: Anda dapat mencari lowongan & tren terbuka.', 'info');
  }, [showToast]);

  const registerUser = useCallback(
    (payload: RegisterPayload) => {
      const newProfile: UserProfile = {
        id: `user-${Date.now()}`,
        name: payload.name.trim(),
        initials: computeInitials(payload.name),
        email: payload.email.trim(),
        phone: payload.phone?.trim() || '081200000000',
        role: 'user',
        location: payload.location?.trim() || 'Bandar Lampung, Lampung',
        birthDate: '2006-01-15',
        educationLevel: payload.educationLevel || 'SMK',
        major: payload.major?.trim() || 'Teknik Komputer & Jaringan (TKJ)',
        institution: 'SMK / Universitas di Lampung',
        graduationYear: '2026',
        experienceSummary: '',
        sectorInterest: 'Teknologi Informasi & Perkantoran',
        consentAt: new Date().toISOString(),
        skills: [
          { id: 'sk-init-1', name: 'Microsoft Office', level: 'Dasar', source: 'self' },
          { id: 'sk-init-2', name: 'Komunikasi Tim', level: 'Dasar', source: 'self' },
        ],
      };
      setState((prev) => ({
        ...prev,
        authMode: 'authenticated',
        user: newProfile,
        savedJobIds: [],
        dismissedJobIds: [],
        testHistory: [],
        activeTestSession: null,
        lastAttemptId: null,
      }));
      showToast('Akun terdaftar sesuai persetujuan UU PDP.', 'success');
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      authMode: 'guest',
    }));
    showToast('Anda telah keluar dari sesi akun.', 'info');
  }, [showToast]);

  const deleteAccount = useCallback(() => {
    setState((prev) => ({
      ...prev,
      authMode: 'guest',
      user: null,
      savedJobIds: [],
      dismissedJobIds: [],
      testHistory: [],
      activeTestSession: null,
      lastAttemptId: null,
    }));
    showToast('Akun dan data pribadi Anda telah dihapus permanen.', 'warning');
  }, [showToast]);

  const updateProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      setState((prev) => {
        const base = prev.user ?? DEFAULT_USER_PROFILE;
        const nextName = patch.name !== undefined ? patch.name : base.name;
        return {
          ...prev,
          user: {
            ...base,
            ...patch,
            initials: computeInitials(nextName),
          },
        };
      });
      showToast('Perubahan profil berhasil disimpan.', 'success');
    },
    [showToast]
  );

  const addUserSkill = useCallback(
    (name: string, level: UserSkill['level']) => {
      const trimmed = name.trim();
      if (!trimmed) return;
      setState((prev) => {
        const base = prev.user ?? DEFAULT_USER_PROFILE;
        if (base.skills.some((s) => s.name.toLowerCase() === trimmed.toLowerCase())) {
          return prev;
        }
        return {
          ...prev,
          user: {
            ...base,
            skills: [
              ...base.skills,
              { id: `sk-${Date.now()}`, name: trimmed, level, source: 'self' },
            ],
          },
        };
      });
      showToast(`Keterampilan "${trimmed}" ditambahkan ke profil.`, 'success');
    },
    [showToast]
  );

  const removeUserSkill = useCallback((skillId: string) => {
    setState((prev) => {
      const base = prev.user ?? DEFAULT_USER_PROFILE;
      return {
        ...prev,
        user: {
          ...base,
          skills: base.skills.filter((s) => s.id !== skillId),
        },
      };
    });
  }, []);

  const toggleSaveJob = useCallback(
    (jobId: string) => {
      setState((prev) => {
        if (prev.authMode === 'guest') {
          showToast('Masuk ke akun terlebih dahulu untuk menyimpan lowongan.', 'warning');
          return prev;
        }
        const exists = prev.savedJobIds.includes(jobId);
        const nextIds = exists
          ? prev.savedJobIds.filter((id) => id !== jobId)
          : [jobId, ...prev.savedJobIds];
        showToast(
          exists ? 'Lowongan dihapus dari simpanan.' : 'Lowongan disimpan ke profil.',
          exists ? 'info' : 'success'
        );
        return { ...prev, savedJobIds: nextIds };
      });
    },
    [showToast]
  );

  const dismissRecommendation = useCallback(
    (jobId: string) => {
      setState((prev) => ({
        ...prev,
        dismissedJobIds: prev.dismissedJobIds.includes(jobId)
          ? prev.dismissedJobIds
          : [...prev.dismissedJobIds, jobId],
      }));
      showToast('Rekomendasi ditandai tidak relevan & disembunyikan.', 'info');
    },
    [showToast]
  );

  const restoreDismissedRecommendations = useCallback(() => {
    setState((prev) => ({ ...prev, dismissedJobIds: [] }));
    showToast('Semua rekomendasi yang disembunyikan telah ditampilkan kembali.', 'info');
  }, [showToast]);

  const recordApplicationClick = useCallback((jobId: string) => {
    setState((prev) => ({
      ...prev,
      applicationClicks: {
        ...prev.applicationClicks,
        [jobId]: (prev.applicationClicks[jobId] ?? 0) + 1,
      },
    }));
  }, []);

  const submitJobReport = useCallback(
    (jobId: string, reason: string, detail: string): boolean => {
      let submitted = false;
      setState((prev) => {
        const job = prev.jobs.find((j) => j.id === jobId);
        if (!job) return prev;
        const reporter = prev.user?.name || 'Pengguna GrowCareer';
        const alreadyReported = prev.reports.some(
          (r) => r.jobId === jobId && r.reporterName === reporter
        );
        if (alreadyReported) {
          return prev;
        }
        submitted = true;
        const newReport: JobReport = {
          id: `rep-${Date.now()}`,
          jobId,
          jobTitle: job.title,
          company: job.company,
          reporterName: reporter,
          reason,
          detail: detail.trim() || reason,
          createdAt: getCurrentTimestampId(),
          status: 'Menunggu Tinjauan',
        };
        return {
          ...prev,
          reports: [newReport, ...prev.reports],
        };
      });
      if (submitted) {
        showToast('Laporan lowongan dikirim ke antrean moderasi admin.', 'success');
      } else {
        showToast('Anda sudah melaporkan lowongan ini sebelumnya.', 'warning');
      }
      return submitted;
    },
    [showToast]
  );

  const startAssessment = useCallback(
    (categoryId: AssessmentCategoryId, forceNew = false) => {
      setState((prev) => {
        if (
          !forceNew &&
          prev.activeTestSession &&
          prev.activeTestSession.categoryId === categoryId &&
          prev.activeTestSession.remainingSeconds > 0
        ) {
          return prev;
        }
        const category = ASSESSMENT_CATEGORIES.find((c) => c.id === categoryId);
        const pool = prev.questions.filter(
          (q) => q.categoryId === categoryId && q.isActive
        );
        const session: ActiveTestSession = {
          categoryId,
          startedAt: Date.now(),
          remainingSeconds: (category?.durationMinutes ?? 15) * 60,
          currentIndex: 0,
          answers: {},
          questionIds: pool.map((q) => q.id),
          lastSavedAt: new Date().toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }),
        };
        return {
          ...prev,
          activeTestSession: session,
        };
      });
    },
    []
  );

  const saveTestAnswer = useCallback(
    (questionId: string, key: 'A' | 'B' | 'C' | 'D') => {
      setState((prev) => {
        if (!prev.activeTestSession) return prev;
        return {
          ...prev,
          activeTestSession: {
            ...prev.activeTestSession,
            answers: {
              ...prev.activeTestSession.answers,
              [questionId]: key,
            },
            lastSavedAt: new Date().toLocaleTimeString('id-ID', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            }),
          },
        };
      });
    },
    []
  );

  const setTestQuestionIndex = useCallback((index: number) => {
    setState((prev) => {
      if (!prev.activeTestSession) return prev;
      const max = Math.max(0, prev.activeTestSession.questionIds.length - 1);
      const safeIndex = Math.min(max, Math.max(0, index));
      return {
        ...prev,
        activeTestSession: {
          ...prev.activeTestSession,
          currentIndex: safeIndex,
        },
      };
    });
  }, []);

  const tickTestTimer = useCallback(() => {
    setState((prev) => {
      if (!prev.activeTestSession) return prev;
      const next = Math.max(0, prev.activeTestSession.remainingSeconds - 1);
      return {
        ...prev,
        activeTestSession: {
          ...prev.activeTestSession,
          remainingSeconds: next,
        },
      };
    });
  }, []);

  const abandonActiveTest = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activeTestSession: null,
    }));
  }, []);

  const submitActiveTest = useCallback((): AssessmentAttempt | null => {
    let createdAttempt: AssessmentAttempt | null = null;
    setState((prev) => {
      const session = prev.activeTestSession;
      if (!session) return prev;
      const category = ASSESSMENT_CATEGORIES.find((c) => c.id === session.categoryId);
      const sessionQuestions = session.questionIds
        .map((id) => prev.questions.find((q) => q.id === id))
        .filter((q): q is Question => Boolean(q));

      if (sessionQuestions.length === 0) return prev;

      let totalCorrect = 0;
      const topicBuckets: Record<string, { correct: number; total: number }> = {};

      for (const q of sessionQuestions) {
        if (!topicBuckets[q.skillTopic]) {
          topicBuckets[q.skillTopic] = { correct: 0, total: 0 };
        }
        topicBuckets[q.skillTopic].total += 1;
        const chosen = session.answers[q.id];
        if (chosen && chosen === q.correctKey) {
          totalCorrect += 1;
          topicBuckets[q.skillTopic].correct += 1;
        }
      }

      const totalScore = Math.round((totalCorrect / sessionQuestions.length) * 100);
      const breakdown: SkillBreakdown[] = Object.entries(topicBuckets).map(
        ([skillTopic, counts]) => {
          const topicScore = Math.round((counts.correct / counts.total) * 100);
          return {
            skillTopic,
            score: topicScore,
            level: scoreToMasteryLevel(topicScore),
          };
        }
      );

      const strengths = breakdown
        .filter((b) => b.score >= 70)
        .map((b) => b.skillTopic);
      const skillGaps = breakdown
        .filter((b) => b.score < 70)
        .map((b) => b.skillTopic);

      const totalAllocated = (category?.durationMinutes ?? 15) * 60;
      createdAttempt = {
        id: `att-${Date.now()}`,
        categoryId: session.categoryId,
        categoryTitle: category?.title ?? 'Asesmen Keterampilan',
        completedAt: getTodayIdDate(),
        totalScore,
        masteryLevel: scoreToMasteryLevel(totalScore),
        correctCount: totalCorrect,
        totalQuestions: sessionQuestions.length,
        breakdown,
        strengths:
          strengths.length > 0
            ? strengths
            : ['Ketekunan Menyelesaikan Asesmen'],
        skillGaps:
          skillGaps.length > 0
            ? skillGaps
            : ['Pendalaman Kasus Praktis Lanjutan'],
        durationSecondsUsed: Math.max(1, totalAllocated - session.remainingSeconds),
      };

      // Update user skills with strengths from assessment
      const currentUser = prev.user ?? DEFAULT_USER_PROFILE;
      const updatedSkills = [...currentUser.skills];
      for (const b of breakdown) {
        if (b.score >= 70) {
          const existingIdx = updatedSkills.findIndex(
            (s) => s.name.toLowerCase() === b.skillTopic.toLowerCase()
          );
          if (existingIdx >= 0) {
            updatedSkills[existingIdx] = {
              ...updatedSkills[existingIdx],
              level: b.level,
              source: 'assessment',
            };
          } else {
            updatedSkills.push({
              id: `sk-ass-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
              name: b.skillTopic,
              level: b.level,
              source: 'assessment',
            });
          }
        }
      }

      return {
        ...prev,
        user: {
          ...currentUser,
          skills: updatedSkills,
        },
        testHistory: [createdAttempt, ...prev.testHistory],
        lastAttemptId: createdAttempt.id,
        activeTestSession: null,
      };
    });
    if (createdAttempt) {
      showToast('Tes selesai! Skor dan analisis skill gap telah dihitung.', 'success');
    }
    return createdAttempt;
  }, [showToast]);

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, unread: false } : n
      ),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
  }, []);

  // Admin actions
  const addJob = useCallback(
    (job: Omit<JobVacancy, 'id' | 'postedAt' | 'fetchedAt'>) => {
      setState((prev) => {
        const newJob: JobVacancy = {
          ...job,
          id: `job-${Date.now()}`,
          postedAt: getTodayIdDate(),
          fetchedAt: getCurrentTimestampId(),
        };
        return {
          ...prev,
          jobs: [newJob, ...prev.jobs],
          auditLogs: appendAudit(
            prev,
            'Tambah Lowongan',
            'Lowongan',
            `${newJob.title} (${newJob.company})`
          ),
        };
      });
      showToast('Lowongan baru berhasil ditambahkan & dicatat di Audit Log.', 'success');
    },
    [showToast]
  );

  const updateJobVerification = useCallback(
    (jobId: string, status: VerificationStatus) => {
      setState((prev) => {
        const target = prev.jobs.find((j) => j.id === jobId);
        if (!target) return prev;
        return {
          ...prev,
          jobs: prev.jobs.map((j) =>
            j.id === jobId ? { ...j, verificationStatus: status } : j
          ),
          auditLogs: appendAudit(
            prev,
            `Ubah Status: ${status}`,
            'Lowongan',
            `${target.title} (${target.company})`
          ),
        };
      });
      showToast(`Status verifikasi diperbarui menjadi "${status}".`, 'success');
    },
    [showToast]
  );

  const deleteJob = useCallback(
    (jobId: string) => {
      setState((prev) => {
        const target = prev.jobs.find((j) => j.id === jobId);
        if (!target) return prev;
        return {
          ...prev,
          jobs: prev.jobs.filter((j) => j.id !== jobId),
          savedJobIds: prev.savedJobIds.filter((id) => id !== jobId),
          auditLogs: appendAudit(
            prev,
            'Hapus Lowongan',
            'Lowongan',
            `${target.title} (${target.company})`
          ),
        };
      });
      showToast('Lowongan dihapus dari daftar aktif.', 'warning');
    },
    [showToast]
  );

  const addQuestion = useCallback(
    (q: Omit<Question, 'id'>) => {
      setState((prev) => {
        const created: Question = {
          ...q,
          id: `q-custom-${Date.now()}`,
        };
        return {
          ...prev,
          questions: [created, ...prev.questions],
          auditLogs: appendAudit(
            prev,
            'Tambah Soal Tes',
            'Bank Soal',
            `${created.skillTopic} (${created.categoryId})`
          ),
        };
      });
      showToast('Soal baru ditambahkan ke Bank Soal Tes.', 'success');
    },
    [showToast]
  );

  const toggleQuestionActive = useCallback(
    (questionId: string) => {
      setState((prev) => {
        const q = prev.questions.find((item) => item.id === questionId);
        if (!q) return prev;
        const nextActive = !q.isActive;
        return {
          ...prev,
          questions: prev.questions.map((item) =>
            item.id === questionId ? { ...item, isActive: nextActive } : item
          ),
          auditLogs: appendAudit(
            prev,
            nextActive ? 'Aktifkan Soal' : 'Nonaktifkan Soal',
            'Bank Soal',
            q.skillTopic
          ),
        };
      });
    },
    []
  );

  const addTraining = useCallback(
    (t: Omit<TrainingProgram, 'id' | 'verifiedAt'>) => {
      setState((prev) => {
        const created: TrainingProgram = {
          ...t,
          id: `prg-${Date.now()}`,
          verifiedAt: getTodayIdDate(),
        };
        return {
          ...prev,
          trainings: [created, ...prev.trainings],
          auditLogs: appendAudit(
            prev,
            'Tambah Pelatihan/Program',
            created.tabType === 'pemerintah' ? 'Program Pemerintah' : 'Pelatihan',
            created.title
          ),
        };
      });
      showToast('Pelatihan/Program baru ditambahkan.', 'success');
    },
    [showToast]
  );

  const resolveReport = useCallback(
    (reportId: string, status: JobReport['status'], hideJob = false) => {
      setState((prev) => {
        const report = prev.reports.find((r) => r.id === reportId);
        if (!report) return prev;
        return {
          ...prev,
          reports: prev.reports.map((r) =>
            r.id === reportId ? { ...r, status } : r
          ),
          jobs: hideJob
            ? prev.jobs.map((j) =>
                j.id === report.jobId
                  ? { ...j, isHiddenByReport: true, verificationStatus: 'Menunggu Verifikasi' }
                  : j
              )
            : prev.jobs,
          auditLogs: appendAudit(
            prev,
            hideJob ? 'Sembunyikan Lowongan Dilaporkan' : `Moderasi Laporan (${status})`,
            'Laporan Lowongan',
            report.jobTitle
          ),
        };
      });
      showToast('Laporan lowongan telah diproses.', 'success');
    },
    [showToast]
  );

  const updateTrendRate = useCallback(
    (trendId: string, tptRate: number, narrative: string) => {
      setState((prev) => {
        const target = prev.trends.find((tr) => tr.id === trendId);
        if (!target) return prev;
        return {
          ...prev,
          trends: prev.trends.map((tr) =>
            tr.id === trendId
              ? { ...tr, tptRate, tptNarrative: narrative, isStaleWarning: false }
              : tr
          ),
          auditLogs: appendAudit(
            prev,
            'Perbarui Data Tren',
            'Data Tren BPS',
            `${target.region} (${target.year})`
          ),
        };
      });
      showToast('Data tren ketenagakerjaan diperbarui.', 'success');
    },
    [showToast]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      hydrated,
      toasts,
      showToast,
      dismissToast,
      loginAsUser,
      loginAsAdmin,
      continueAsGuest,
      registerUser,
      logout,
      deleteAccount,
      updateProfile,
      addUserSkill,
      removeUserSkill,
      toggleSaveJob,
      dismissRecommendation,
      restoreDismissedRecommendations,
      recordApplicationClick,
      submitJobReport,
      startAssessment,
      saveTestAnswer,
      setTestQuestionIndex,
      tickTestTimer,
      abandonActiveTest,
      submitActiveTest,
      markNotificationRead,
      markAllNotificationsRead,
      addJob,
      updateJobVerification,
      deleteJob,
      addQuestion,
      toggleQuestionActive,
      addTraining,
      resolveReport,
      updateTrendRate,
    }),
    [
      state,
      hydrated,
      toasts,
      showToast,
      dismissToast,
      loginAsUser,
      loginAsAdmin,
      continueAsGuest,
      registerUser,
      logout,
      deleteAccount,
      updateProfile,
      addUserSkill,
      removeUserSkill,
      toggleSaveJob,
      dismissRecommendation,
      restoreDismissedRecommendations,
      recordApplicationClick,
      submitJobReport,
      startAssessment,
      saveTestAnswer,
      setTestQuestionIndex,
      tickTestTimer,
      abandonActiveTest,
      submitActiveTest,
      markNotificationRead,
      markAllNotificationsRead,
      addJob,
      updateJobVerification,
      deleteJob,
      addQuestion,
      toggleQuestionActive,
      addTraining,
      resolveReport,
      updateTrendRate,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp harus digunakan di dalam AppProvider');
  }
  return ctx;
}

