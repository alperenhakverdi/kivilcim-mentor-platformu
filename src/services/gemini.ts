import { GoogleGenerativeAI } from '@google/generative-ai';

// Gemini API servisini başlat
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export interface MatchingPromptData {
  menteeProfile: {
    firstName: string;
    sector: string;
    currentPosition: string;
    experience: number;
    goals: string[];
    skillsNeeded: string[];
    mentorshipGoals: string[];
    education?: {
      university: string;
      department: string;
      graduationYear: number;
    };
  };
  availableMentors: Array<{
    id: string;
    firstName: string;
    lastName: string;
    sector: string;
    currentPosition: string;
    experience: number;
    expertise: string[];
    mentorshipAreas: string[];
    company?: string;
  }>;
}

export interface AIMatchingResult {
  mentorId: string;
  score: number;
  matchReasons: string[];
  compatibilityAnalysis: string;
}

export class GeminiService {
  private model;

  constructor() {
    this.model = genAI.getGenerativeModel({ model: 'gemini-pro' });
  }

  /**
   * Ana eşleştirme fonksiyonu - AI ile mentor-menti uyumluluğu analizi
   */
  async findBestMentorMatches(data: MatchingPromptData): Promise<AIMatchingResult[]> {
    try {
      const prompt = this.createMatchingPrompt(data);
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      return this.parseAIResponse(text, data.availableMentors);
    } catch (error) {
      console.error('Gemini API Error:', error);
      // Fallback olarak basit skorlama sistemi kullan
      return this.fallbackMatching(data);
    }
  }

  /**
   * Mentor-menti eşleştirmesi için detaylı prompt oluşturur
   */
  private createMatchingPrompt(data: MatchingPromptData): string {
    const { menteeProfile, availableMentors } = data;

    return `
Sen bir kariyer mentorluk uzmanısın. Aşağıdaki menti profili için en uygun mentorları seç ve analiz et.

MENTİ PROFİLİ:
Ad: ${menteeProfile.firstName}
Sektör: ${menteeProfile.sector}
Mevcut Pozisyon: ${menteeProfile.currentPosition}
Deneyim: ${menteeProfile.experience} yıl
${menteeProfile.education ? `Eğitim: ${menteeProfile.education.university} - ${menteeProfile.education.department}` : ''}

Kariyer Hedefleri:
${menteeProfile.goals.map(goal => `- ${goal}`).join('\n')}

İhtiyaç Duyulan Beceriler:
${menteeProfile.skillsNeeded.map(skill => `- ${skill}`).join('\n')}

Mentorluk Hedefleri:
${menteeProfile.mentorshipGoals.map(goal => `- ${goal}`).join('\n')}

MEVCUT MENTORLAR:
${availableMentors.map((mentor, index) => `
${index + 1}. ID: ${mentor.id}
   Ad: ${mentor.firstName} ${mentor.lastName}
   Sektör: ${mentor.sector}
   Pozisyon: ${mentor.currentPosition}
   Deneyim: ${mentor.experience} yıl
   ${mentor.company ? `Şirket: ${mentor.company}` : ''}
   Uzmanlık Alanları: ${mentor.expertise.join(', ')}
   Mentorluk Alanları: ${mentor.mentorshipAreas.join(', ')}
`).join('')}

GÖREV:
Her mentor için uyumluluk analizi yap ve 0-100 arası skor ver. En az 3, en fazla 5 mentor öner.

Değerlendirme Kriterleri:
1. Sektör Uyumluluğu (25%): Aynı veya ilgili sektör
2. Deneyim Farkı (20%): Mentorların en az 3 yıl daha fazla deneyimi olmalı
3. Beceri Uyumluluğu (25%): Mentinin ihtiyacı olan becerilerde mentor uzmanlığı
4. Mentorluk Alan Uyumluluğu (20%): Mentinin hedefleri ile mentorun mentorluk alanları
5. Kariyer Hedef Uyumluluğu (10%): Mentinin hedefleri ile mentorun deneyimi

ÇIKTI FORMATI:
Her önerilen mentor için aşağıdaki JSON formatında yanıt ver:

{
  "matches": [
    {
      "mentorId": "mentor_id_here",
      "score": 85,
      "matchReasons": [
        "Aynı teknoloji sektöründe 10+ yıl deneyim",
        "Liderlik ve proje yönetimi konularında uzman",
        "Teknik beceri geliştirme konusunda mentorluk veriyor"
      ],
      "compatibilityAnalysis": "Bu mentor, mentinin teknik beceri geliştirme ve liderlik hedefleri için mükemmel bir eş. Aynı sektörde geniş deneyimi ve proje yönetimi uzmanlığı ile mentiye değerli rehberlik sağlayabilir."
    }
  ]
}

Sadece JSON yanıtı ver, başka açıklama ekleme.
    `;
  }

  /**
   * AI yanıtını parse eder ve yapılandırılmış veri döner
   */
  private parseAIResponse(response: string, availableMentors: MatchingPromptData['availableMentors']): AIMatchingResult[] {
    try {
      // JSON parse et
      const cleanedResponse = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      const parsed = JSON.parse(cleanedResponse);
      
      if (parsed.matches && Array.isArray(parsed.matches)) {
        return parsed.matches.map((match: any) => ({
          mentorId: match.mentorId,
          score: Math.min(100, Math.max(0, match.score)),
          matchReasons: match.matchReasons || [],
          compatibilityAnalysis: match.compatibilityAnalysis || ''
        }));
      }
    } catch (error) {
      console.error('AI response parse error:', error);
    }

    // Parse başarısız olursa fallback kullan
    return this.fallbackMatching({ menteeProfile: {} as any, availableMentors });
  }

  /**
   * AI servis çalışmadığında kullanılacak basit eşleştirme algoritması
   */
  private fallbackMatching(data: MatchingPromptData): AIMatchingResult[] {
    const { menteeProfile, availableMentors } = data;
    
    const scoredMentors = availableMentors.map(mentor => {
      let score = 0;
      const reasons: string[] = [];

      // Sektör uyumluluğu (25 puan)
      if (mentor.sector === menteeProfile.sector) {
        score += 25;
        reasons.push('Aynı sektörde çalışıyor');
      } else {
        score += 10;
        reasons.push('Farklı ama ilgili sektör deneyimi');
      }

      // Deneyim farkı (20 puan)
      const experienceDiff = mentor.experience - menteeProfile.experience;
      if (experienceDiff >= 5) {
        score += 20;
        reasons.push(`${experienceDiff} yıl daha fazla deneyim`);
      } else if (experienceDiff >= 3) {
        score += 15;
        reasons.push('Yeterli deneyim farkı');
      }

      // Beceri uyumluluğu (25 puan)
      const skillMatches = menteeProfile.skillsNeeded.filter(skill =>
        mentor.expertise.some(exp => exp.toLowerCase().includes(skill.toLowerCase()))
      ).length;
      
      if (skillMatches > 0) {
        score += Math.min(25, skillMatches * 8);
        reasons.push(`${skillMatches} beceri alanında uzmanlık`);
      }

      // Mentorluk alan uyumluluğu (20 puan)
      const mentorshipMatches = menteeProfile.mentorshipGoals.filter(goal =>
        mentor.mentorshipAreas.some(area => area.toLowerCase().includes(goal.toLowerCase()))
      ).length;

      if (mentorshipMatches > 0) {
        score += Math.min(20, mentorshipMatches * 7);
        reasons.push(`${mentorshipMatches} mentorluk hedefi uyumluluğu`);
      }

      // Kariyer hedef uyumluluğu (10 puan)
      const careerMatches = menteeProfile.goals.filter(goal =>
        mentor.mentorshipAreas.some(area => area.toLowerCase().includes(goal.toLowerCase()))
      ).length;

      if (careerMatches > 0) {
        score += Math.min(10, careerMatches * 3);
        reasons.push('Kariyer hedefleri uyumlu');
      }

      return {
        mentorId: mentor.id,
        score: Math.min(100, score),
        matchReasons: reasons,
        compatibilityAnalysis: `Uyumluluk skoru: ${score}/100. ${reasons.join(', ')}.`
      };
    });

    // Skora göre sırala ve en iyi 5'ini al
    return scoredMentors
      .filter(mentor => mentor.score >= 30) // Minimum %30 uyumluluk
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }

  /**
   * Mentor profil analizi - güçlü yönlerini ve mentorluk stilini analiz eder
   */
  async analyzeMentorProfile(mentorProfile: any): Promise<string> {
    try {
      const prompt = `
Aşağıdaki mentor profilini analiz et ve 2-3 cümlelik özet çıkar:

Mentor: ${mentorProfile.firstName} ${mentorProfile.lastName}
Pozisyon: ${mentorProfile.currentPosition}
Sektör: ${mentorProfile.sector}
Deneyim: ${mentorProfile.experience} yıl
Uzmanlık: ${mentorProfile.expertise.join(', ')}
Mentorluk Alanları: ${mentorProfile.mentorshipAreas.join(', ')}

Bu mentorun güçlü yönlerini ve nasıl mentorluk yapabileceğini açıkla.
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Mentor analysis error:', error);
      return `${mentorProfile.firstName} ${mentorProfile.lastName}, ${mentorProfile.sector} sektöründe ${mentorProfile.experience} yıllık deneyimi ile ${mentorProfile.mentorshipAreas.join(' ve ')} konularında mentorluk vermektedir.`;
    }
  }
}

// Singleton instance export
export const geminiService = new GeminiService();