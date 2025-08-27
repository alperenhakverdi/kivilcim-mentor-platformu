import { SectorOption, SkillOption } from '@/types';

// Sectors based on Turkish job market
export const SECTORS: SectorOption[] = [
  { value: 'technology', label: 'Teknoloji' },
  { value: 'finance', label: 'Finans' },
  { value: 'healthcare', label: 'Sağlık' },
  { value: 'education', label: 'Eğitim' },
  { value: 'marketing', label: 'Pazarlama' },
  { value: 'hr', label: 'İnsan Kaynakları' },
  { value: 'sales', label: 'Satış' },
  { value: 'consulting', label: 'Danışmanlık' },
  { value: 'media', label: 'Medya ve İletişim' },
  { value: 'law', label: 'Hukuk' },
  { value: 'engineering', label: 'Mühendislik' },
  { value: 'design', label: 'Tasarım' },
  { value: 'manufacturing', label: 'İmalat' },
  { value: 'retail', label: 'Perakende' },
  { value: 'logistics', label: 'Lojistik' },
  { value: 'other', label: 'Diğer' },
];

export const SKILLS: SkillOption[] = [
  // Technical skills
  { value: 'programming', label: 'Programlama', category: 'technical' },
  { value: 'data-analysis', label: 'Veri Analizi', category: 'technical' },
  { value: 'project-management', label: 'Proje Yönetimi', category: 'technical' },
  { value: 'digital-marketing', label: 'Dijital Pazarlama', category: 'technical' },
  { value: 'ui-ux-design', label: 'UI/UX Tasarım', category: 'technical' },
  
  // Leadership skills
  { value: 'team-management', label: 'Takım Yönetimi', category: 'leadership' },
  { value: 'strategic-thinking', label: 'Stratejik Düşünme', category: 'leadership' },
  { value: 'decision-making', label: 'Karar Verme', category: 'leadership' },
  { value: 'change-management', label: 'Değişim Yönetimi', category: 'leadership' },
  
  // Communication skills
  { value: 'public-speaking', label: 'Topluluk Önünde Konuşma', category: 'communication' },
  { value: 'presentation', label: 'Sunum Becerileri', category: 'communication' },
  { value: 'negotiation', label: 'Müzakere', category: 'communication' },
  { value: 'networking', label: 'Ağ Oluşturma', category: 'communication' },
  
  // Business skills
  { value: 'financial-analysis', label: 'Finansal Analiz', category: 'business' },
  { value: 'business-development', label: 'İş Geliştirme', category: 'business' },
  { value: 'customer-relations', label: 'Müşteri İlişkileri', category: 'business' },
  { value: 'market-research', label: 'Pazar Araştırması', category: 'business' },
];

export const MENTORSHIP_AREAS = [
  'Kariyer Planlama',
  'Liderlik Gelişimi',
  'Teknik Beceri Geliştirme',
  'İş-Yaşam Dengesi',
  'Ağ Oluşturma',
  'Girişimcilik',
  'Kişisel Marka',
  'İletişim Becerileri',
  'Müzakere Becerileri',
  'Stres Yönetimi',
  'Zaman Yönetimi',
  'Performans Değerlendirme',
  'Öz Güven Geliştirme',
  'Rol Değişimi',
  'Sektör Değişimi',
];

export const EXPERIENCE_LEVELS = [
  { value: '0-2', label: '0-2 yıl (Junior)' },
  { value: '3-5', label: '3-5 yıl (Mid-level)' },
  { value: '6-10', label: '6-10 yıl (Senior)' },
  { value: '11-15', label: '11-15 yıl (Lead/Manager)' },
  { value: '15+', label: '15+ yıl (Executive)' },
];

export const UNIVERSITIES = [
  'Boğaziçi Üniversitesi',
  'İstanbul Teknik Üniversitesi',
  'Middle East Technical University',
  'Koç Üniversitesi',
  'Sabancı Üniversitesi',
  'Bilkent Üniversitesi',
  'İstanbul Üniversitesi',
  'Ankara Üniversitesi',
  'Hacettepe Üniversitesi',
  'Gazi Üniversitesi',
  'Yıldız Teknik Üniversitesi',
  'Diğer',
];

export const DEPARTMENTS = [
  'Bilgisayar Mühendisliği',
  'Endüstri Mühendisliği',
  'Elektrik-Elektronik Mühendisliği',
  'Makine Mühendisliği',
  'İktisat',
  'İşletme',
  'Psikoloji',
  'Hukuk',
  'Tıp',
  'Matematik',
  'Fizik',
  'Kimya',
  'Biyoloji',
  'Diğer',
];

// Firebase configuration constants
export const COLLECTIONS = {
  USERS: 'users',
  PROFILES: 'profiles',
  MATCH_REQUESTS: 'matchRequests',
  NOTIFICATIONS: 'notifications',
} as const;

// App configuration
export const APP_CONFIG = {
  MAX_MENTOR_REQUESTS: 3,
  MATCHING_SCORE_THRESHOLD: 0.6,
  PROFILE_COMPLETION_STEPS: {
    BASIC_INFO: 'basic-info',
    EDUCATION: 'education',
    CAREER: 'career',
    SKILLS: 'skills',
  },
} as const;