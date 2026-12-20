import {
  AssessmentAttempt,
  EducationLevel,
  JobMatchResult,
  JobVacancy,
  SkillMasteryLevel,
  UserProfile,
} from '@/types';

const EDUCATION_RANK: Record<EducationLevel, number> = {
  SMA: 1,
  SMK: 1,
  D3: 2,
  S1: 3,
};

export function calculateProfileCompletion(profile: UserProfile): number {
  const checks = [
    Boolean(profile.name.trim()),
    Boolean(profile.email.trim()),
    Boolean(profile.location.trim()),
    Boolean(profile.educationLevel),
    Boolean(profile.major.trim()),
    Boolean(profile.institution.trim()),
    Boolean(profile.graduationYear.trim()),
    Boolean(profile.experienceSummary.trim()),
    Boolean(profile.sectorInterest.trim()),
    profile.skills.length >= 3,
  ];
  const filled = checks.filter(Boolean).length;
  return Math.round((filled / checks.length) * 100);
}

export function scoreToMasteryLevel(score: number): SkillMasteryLevel {
  if (score >= 85) return 'Mahir';
  if (score >= 70) return 'Menengah';
  if (score >= 50) return 'Dasar';
  return 'Perlu Ditingkatkan';
}

export function matchJobToUser(
  job: JobVacancy,
  profile: UserProfile | null,
  testHistory: AssessmentAttempt[]
): JobMatchResult {
  if (!profile) {
    return {
      job,
      score: 65,
      category: 'Sedang',
      reasons: [
        job.noExperienceOk
          ? 'Menerima pelamar tanpa pengalaman kerja'
          : `Kualifikasi minimal ${job.educationMin}`,
        `Lokasi penempatan di ${job.location}`,
      ],
      matchedSkills: job.requiredSkills.slice(0, 2),
      skillGaps: job.requiredSkills.slice(2),
    };
  }

  let score = 0;
  const reasons: string[] = [];

  // 1. Education Check (max 25 pts)
  const userEduRank = EDUCATION_RANK[profile.educationLevel];
  const jobEduRank = EDUCATION_RANK[job.educationMin];
  if (userEduRank >= jobEduRank) {
    score += 25;
    reasons.push(`Memenuhi kualifikasi minimal ${job.educationMin}`);
  } else {
    score += 5;
  }

  // 2. Major Relevance (max 20 pts)
  const normalizedMajor = profile.major.toLowerCase();
  const majorMatched = job.relevantMajors.some((m) => {
    const token = m.toLowerCase();
    return (
      normalizedMajor.includes(token) ||
      token === 'umum' ||
      (normalizedMajor.includes('tkj') && token.includes('jaringan')) ||
      (normalizedMajor.includes('komputer') && token.includes('informatika'))
    );
  });
  if (majorMatched) {
    score += 20;
    const shortMajor = profile.major.includes('TKJ')
      ? 'jurusan TKJ'
      : `jurusan ${profile.major}`;
    reasons.push(`Sesuai ${shortMajor}`);
  } else {
    score += 8;
  }

  // 3. Location Match (max 15 pts)
  const userCity = profile.location.toLowerCase();
  const jobCity = job.location.toLowerCase();
  if (userCity.includes(jobCity) || jobCity.includes('daring')) {
    score += 15;
    reasons.push(`Domisili ${job.location}`);
  } else {
    score += 6;
  }

  // 4. Skill & Test Score Match (max 40 pts)
  const userSkillNames = new Set(profile.skills.map((s) => s.name.toLowerCase()));
  const matchedSkills: string[] = [];
  const skillGaps: string[] = [];

  for (const reqSkill of job.requiredSkills) {
    const reqLower = reqSkill.toLowerCase();
    const hasSkill = Array.from(userSkillNames).some(
      (us) => us === reqLower || us.includes(reqLower) || reqLower.includes(us)
    );
    if (hasSkill) {
      matchedSkills.push(reqSkill);
    } else {
      skillGaps.push(reqSkill);
    }
  }

  const skillRatio =
    job.requiredSkills.length > 0
      ? matchedSkills.length / job.requiredSkills.length
      : 0.5;
  score += Math.round(skillRatio * 28);

  const relevantTest = testHistory.find((t) => t.categoryId === job.recommendedCategory) || testHistory[0];
  if (relevantTest) {
    const testBonus = Math.round((relevantTest.totalScore / 100) * 12);
    score += testBonus;
    if (relevantTest.totalScore >= 70) {
      reasons.push(
        `Skor ${relevantTest.categoryTitle} ${relevantTest.totalScore} memenuhi syarat`
      );
    }
  } else if (job.noExperienceOk) {
    score += 8;
    reasons.push('Menerima lulusan baru tanpa pengalaman');
  }

  // Special adjustment if job requires experience not yet matched
  if (!job.noExperienceOk && !profile.experienceSummary.trim()) {
    score -= 10;
  }

  const clampedScore = Math.max(30, Math.min(96, score));
  const category: JobMatchResult['category'] =
    clampedScore >= 75
      ? 'Kecocokan Tinggi'
      : clampedScore >= 55
      ? 'Sedang'
      : 'Rendah';

  return {
    job,
    score: clampedScore,
    category,
    reasons: reasons.slice(0, 3),
    matchedSkills,
    skillGaps,
  };
}

