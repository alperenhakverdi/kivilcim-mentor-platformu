import { 
  collection, 
  query, 
  where, 
  getDocs, 
  doc, 
  getDoc,
  limit,
  orderBy 
} from 'firebase/firestore';
import { db } from './firebase';
import { geminiService, MatchingPromptData, AIMatchingResult } from './gemini';
import { COLLECTIONS, APP_CONFIG } from '@/constants';
import { Profile, MentorProfile, MenteeProfile, MatchResult } from '@/types';

export class MatchingService {
  /**
   * Menti için en uygun mentorları bulur
   */
  async findMentorsForMentee(menteeId: string): Promise<MatchResult[]> {
    try {
      // Menti profilini getir
      const menteeProfile = await this.getMenteeProfile(menteeId);
      if (!menteeProfile) {
        throw new Error('Menti profili bulunamadı');
      }

      // Uygun mentorları getir
      const availableMentors = await this.getAvailableMentors(menteeProfile);
      
      if (availableMentors.length === 0) {
        return [];
      }

      // AI ile eşleştirme yap
      const matchingData: MatchingPromptData = {
        menteeProfile: {
          firstName: menteeProfile.firstName,
          sector: menteeProfile.career.sector,
          currentPosition: menteeProfile.career.currentPosition,
          experience: menteeProfile.career.experience,
          goals: menteeProfile.career.goals,
          skillsNeeded: menteeProfile.skillsNeeded || [],
          mentorshipGoals: menteeProfile.mentorshipGoals || [],
          education: menteeProfile.education
        },
        availableMentors: availableMentors.map(mentor => ({
          id: mentor.id,
          firstName: mentor.profile.firstName,
          lastName: mentor.profile.lastName,
          sector: mentor.profile.career.sector,
          currentPosition: mentor.profile.career.currentPosition,
          experience: mentor.profile.career.experience,
          expertise: mentor.profile.expertise || [],
          mentorshipAreas: mentor.profile.mentorshipAreas || [],
          company: mentor.profile.career.company
        }))
      };

      const aiResults = await geminiService.findBestMentorMatches(matchingData);

      // AI sonuçlarını MatchResult formatına dönüştür
      return await this.convertAIResultsToMatchResults(aiResults, availableMentors);

    } catch (error) {
      console.error('Matching error:', error);
      throw error;
    }
  }

  /**
   * Menti profilini getirir
   */
  private async getMenteeProfile(menteeId: string): Promise<MenteeProfile | null> {
    try {
      const profileRef = doc(db, COLLECTIONS.PROFILES, menteeId);
      const profileDoc = await getDoc(profileRef);
      
      if (profileDoc.exists()) {
        return profileDoc.data() as MenteeProfile;
      }
      return null;
    } catch (error) {
      console.error('Error fetching mentee profile:', error);
      return null;
    }
  }

  /**
   * Mevcut mentorları getirir (filtrelenmiş)
   */
  private async getAvailableMentors(menteeProfile: MenteeProfile): Promise<Array<{id: string, profile: MentorProfile}>> {
    try {
      // Users collection'dan mentor rolündeki kullanıcıları getir
      const usersQuery = query(
        collection(db, COLLECTIONS.USERS),
        where('role', '==', 'mentor'),
        where('profileCompleted', '==', true),
        limit(20) // Performance için limit
      );

      const usersSnapshot = await getDocs(usersQuery);
      const mentors: Array<{id: string, profile: MentorProfile}> = [];

      // Her mentor için profil bilgilerini getir
      for (const userDoc of usersSnapshot.docs) {
        const userId = userDoc.id;
        const profileRef = doc(db, COLLECTIONS.PROFILES, userId);
        const profileDoc = await getDoc(profileRef);

        if (profileDoc.exists()) {
          const profile = profileDoc.data() as MentorProfile;
          
          // Temel filtreleme kuralları
          if (this.isEligibleMentor(profile, menteeProfile)) {
            mentors.push({ id: userId, profile });
          }
        }
      }

      return mentors;
    } catch (error) {
      console.error('Error fetching available mentors:', error);
      return [];
    }
  }

  /**
   * Mentor'un uygun olup olmadığını kontrol eder
   */
  private isEligibleMentor(mentorProfile: MentorProfile, menteeProfile: MenteeProfile): boolean {
    // Minimum deneyim farkı kontrolü
    const experienceDiff = mentorProfile.career.experience - menteeProfile.career.experience;
    if (experienceDiff < 2) {
      return false; // En az 2 yıl fark olmalı
    }

    // Mentor'un uzmanlık alanları ve mentorluk alanları var mı?
    if (!mentorProfile.expertise || mentorProfile.expertise.length === 0) {
      return false;
    }

    if (!mentorProfile.mentorshipAreas || mentorProfile.mentorshipAreas.length === 0) {
      return false;
    }

    return true;
  }

  /**
   * AI sonuçlarını MatchResult formatına dönüştürür
   */
  private async convertAIResultsToMatchResults(
    aiResults: AIMatchingResult[], 
    availableMentors: Array<{id: string, profile: MentorProfile}>
  ): Promise<MatchResult[]> {
    const matchResults: MatchResult[] = [];

    for (const aiResult of aiResults) {
      const mentor = availableMentors.find(m => m.id === aiResult.mentorId);
      if (mentor) {
        matchResults.push({
          mentorId: aiResult.mentorId,
          mentor: mentor.profile,
          score: aiResult.score / 100, // 0-1 arası normalize et
          matchReasons: aiResult.matchReasons,
          commonInterests: this.extractCommonInterests(mentor.profile, aiResult.matchReasons)
        });
      }
    }

    return matchResults;
  }

  /**
   * Ortak ilgi alanlarını çıkarır
   */
  private extractCommonInterests(mentorProfile: MentorProfile, matchReasons: string[]): string[] {
    const interests: string[] = [];
    
    // Mentorluk alanlarından ortak olanları bul
    if (mentorProfile.mentorshipAreas) {
      interests.push(...mentorProfile.mentorshipAreas);
    }

    // Uzmanlık alanlarından bazılarını ekle
    if (mentorProfile.expertise) {
      interests.push(...mentorProfile.expertise.slice(0, 3));
    }

    return [...new Set(interests)]; // Duplicate'leri kaldır
  }

  /**
   * Mentor için potansiyel mentileri bulur
   */
  async findMenteesForMentor(mentorId: string): Promise<Array<{id: string, profile: MenteeProfile, compatibilityScore: number}>> {
    try {
      const mentorProfile = await this.getMentorProfile(mentorId);
      if (!mentorProfile) {
        throw new Error('Mentor profili bulunamadı');
      }

      // Aktif menti profillerini getir
      const usersQuery = query(
        collection(db, COLLECTIONS.USERS),
        where('role', '==', 'mentee'),
        where('profileCompleted', '==', true),
        limit(15)
      );

      const usersSnapshot = await getDocs(usersQuery);
      const mentees: Array<{id: string, profile: MenteeProfile, compatibilityScore: number}> = [];

      for (const userDoc of usersSnapshot.docs) {
        const userId = userDoc.id;
        const profileRef = doc(db, COLLECTIONS.PROFILES, userId);
        const profileDoc = await getDoc(profileRef);

        if (profileDoc.exists()) {
          const profile = profileDoc.data() as MenteeProfile;
          const score = this.calculateCompatibilityScore(mentorProfile, profile);
          
          if (score > 0.3) { // Minimum %30 uyumluluk
            mentees.push({ id: userId, profile, compatibilityScore: score });
          }
        }
      }

      // Skora göre sırala
      return mentees.sort((a, b) => b.compatibilityScore - a.compatibilityScore);

    } catch (error) {
      console.error('Error finding mentees for mentor:', error);
      return [];
    }
  }

  /**
   * Mentor profilini getirir
   */
  private async getMentorProfile(mentorId: string): Promise<MentorProfile | null> {
    try {
      const profileRef = doc(db, COLLECTIONS.PROFILES, mentorId);
      const profileDoc = await getDoc(profileRef);
      
      if (profileDoc.exists()) {
        return profileDoc.data() as MentorProfile;
      }
      return null;
    } catch (error) {
      console.error('Error fetching mentor profile:', error);
      return null;
    }
  }

  /**
   * Mentor-menti uyumluluk skoru hesaplar (basit algoritma)
   */
  private calculateCompatibilityScore(mentor: MentorProfile, mentee: MenteeProfile): number {
    let score = 0;
    let maxScore = 100;

    // Sektör uyumluluğu (25%)
    if (mentor.career.sector === mentee.career.sector) {
      score += 25;
    } else {
      score += 10; // Farklı sektör de olabilir
    }

    // Deneyim farkı (20%)
    const experienceDiff = mentor.career.experience - mentee.career.experience;
    if (experienceDiff >= 5) {
      score += 20;
    } else if (experienceDiff >= 3) {
      score += 15;
    } else if (experienceDiff >= 2) {
      score += 10;
    }

    // Beceri-uzmanlık uyumu (30%)
    if (mentee.skillsNeeded && mentor.expertise) {
      const skillMatches = mentee.skillsNeeded.filter(skill =>
        mentor.expertise!.some(exp => exp.toLowerCase().includes(skill.toLowerCase()))
      ).length;
      score += Math.min(30, skillMatches * 10);
    }

    // Mentorluk hedefleri uyumu (25%)
    if (mentee.mentorshipGoals && mentor.mentorshipAreas) {
      const goalMatches = mentee.mentorshipGoals.filter(goal =>
        mentor.mentorshipAreas!.some(area => area.toLowerCase().includes(goal.toLowerCase()))
      ).length;
      score += Math.min(25, goalMatches * 8);
    }

    return Math.min(1, score / maxScore); // 0-1 arası normalize et
  }

  /**
   * Popüler mentor alanlarını getirir (istatistik için)
   */
  async getPopularMentorshipAreas(): Promise<Array<{area: string, count: number}>> {
    try {
      const usersQuery = query(
        collection(db, COLLECTIONS.USERS),
        where('role', '==', 'mentor'),
        where('profileCompleted', '==', true)
      );

      const usersSnapshot = await getDocs(usersQuery);
      const areaCount: Record<string, number> = {};

      for (const userDoc of usersSnapshot.docs) {
        const profileRef = doc(db, COLLECTIONS.PROFILES, userDoc.id);
        const profileDoc = await getDoc(profileRef);

        if (profileDoc.exists()) {
          const profile = profileDoc.data() as MentorProfile;
          if (profile.mentorshipAreas) {
            profile.mentorshipAreas.forEach(area => {
              areaCount[area] = (areaCount[area] || 0) + 1;
            });
          }
        }
      }

      return Object.entries(areaCount)
        .map(([area, count]) => ({ area, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);

    } catch (error) {
      console.error('Error getting popular mentorship areas:', error);
      return [];
    }
  }
}

// Singleton instance export
export const matchingService = new MatchingService();