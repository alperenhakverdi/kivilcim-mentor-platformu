// User roles
export type UserRole = 'mentor' | 'mentee';

// Authentication types
export interface User {
  uid: string;
  email: string;
  displayName?: string;
  role?: UserRole;
  profileCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Profile types
export interface BasicInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

export interface Education {
  university: string;
  department: string;
  graduationYear: number;
  degree?: 'bachelor' | 'master' | 'phd';
}

export interface Career {
  sector: string;
  currentPosition: string;
  experience: number; // years
  goals: string[];
  company?: string;
}

export interface MenteeProfile extends BasicInfo {
  education: Education;
  career: Career;
  skillsNeeded: string[];
  mentorshipGoals: string[];
}

export interface MentorProfile extends BasicInfo {
  career: Career;
  mentorshipAreas: string[];
  expertise: string[];
  maxMentees?: number;
  availableHours?: number;
}

export type Profile = MenteeProfile | MentorProfile;

// Matching types
export interface MatchCriteria {
  careerGoals: string[];
  skills: string[];
  sector: string;
  experience: string;
  mentorshipAreas: string[];
}

export interface MatchResult {
  mentorId: string;
  mentor: MentorProfile;
  score: number;
  matchReasons: string[];
  commonInterests: string[];
}

// Request types
export type RequestStatus = 'pending' | 'accepted' | 'rejected' | 'cancelled';

export interface MatchRequest {
  id: string;
  menteeId: string;
  mentorId: string;
  status: RequestStatus;
  aiScore: number;
  matchReasons: string[];
  message?: string;
  createdAt: Date;
  respondedAt?: Date;
}

// Form types
export interface ProfileFormData {
  basicInfo: BasicInfo;
  education?: Education;
  career: Career;
  skillsNeeded?: string[];
  mentorshipAreas?: string[];
  expertise?: string[];
  mentorshipGoals?: string[];
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Constants types
export interface SectorOption {
  value: string;
  label: string;
}

export interface SkillOption {
  value: string;
  label: string;
  category: 'technical' | 'leadership' | 'communication' | 'business';
}