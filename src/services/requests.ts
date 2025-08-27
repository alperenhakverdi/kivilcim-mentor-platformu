import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  query, 
  where, 
  getDocs, 
  getDoc,
  orderBy,
  limit,
  Timestamp,
  deleteDoc
} from 'firebase/firestore';
import { db } from './firebase';
import { COLLECTIONS, APP_CONFIG } from '@/constants';
import { MatchRequest, RequestStatus } from '@/types';

export class RequestService {
  /**
   * Yeni bir mentorluk talebi oluşturur
   */
  async sendMatchRequest(
    menteeId: string, 
    mentorId: string, 
    message?: string
  ): Promise<string> {
    try {
      // Önce mevcut taleplerini kontrol et
      const existingRequestsCount = await this.getActiveRequestCount(menteeId);
      if (existingRequestsCount >= APP_CONFIG.MAX_MENTOR_REQUESTS) {
        throw new Error(`En fazla ${APP_CONFIG.MAX_MENTOR_REQUESTS} mentor'a talep gönderebilirsiniz`);
      }

      // Aynı mentor'a daha önce talep gönderilmiş mi kontrol et
      const existingRequest = await this.getExistingRequest(menteeId, mentorId);
      if (existingRequest) {
        throw new Error('Bu mentora daha önce talep gönderdiniz');
      }

      // Yeni talep oluştur
      const requestData = {
        menteeId,
        mentorId,
        status: 'pending' as RequestStatus,
        message: message || '',
        createdAt: Timestamp.now(),
        aiScore: 0, // Bu AI eşleştirme sonucundan gelecek
        matchReasons: [] as string[],
      };

      const docRef = await addDoc(collection(db, COLLECTIONS.MATCH_REQUESTS), requestData);
      
      // TODO: Notification service ile mentora bildirim gönder
      // await notificationService.sendNewRequestNotification(mentorId, menteeId);

      return docRef.id;
    } catch (error) {
      console.error('Error sending match request:', error);
      throw error;
    }
  }

  /**
   * Mentor'un gelen talebi yanıtlaması (kabul/red)
   */
  async respondToRequest(
    requestId: string, 
    mentorId: string, 
    response: 'accepted' | 'rejected'
  ): Promise<void> {
    try {
      const requestRef = doc(db, COLLECTIONS.MATCH_REQUESTS, requestId);
      const requestDoc = await getDoc(requestRef);

      if (!requestDoc.exists()) {
        throw new Error('Talep bulunamadı');
      }

      const requestData = requestDoc.data() as MatchRequest;
      
      // Yetki kontrolü
      if (requestData.mentorId !== mentorId) {
        throw new Error('Bu talebi yanıtlama yetkiniz yok');
      }

      if (requestData.status !== 'pending') {
        throw new Error('Bu talep zaten yanıtlanmış');
      }

      // Talebi güncelle
      await updateDoc(requestRef, {
        status: response,
        respondedAt: Timestamp.now(),
      });

      // TODO: Mentiye bildirim gönder
      // await notificationService.sendRequestResponseNotification(
      //   requestData.menteeId, 
      //   mentorId, 
      //   response
      // );

    } catch (error) {
      console.error('Error responding to request:', error);
      throw error;
    }
  }

  /**
   * Kullanıcının aktif talep sayısını getirir
   */
  async getActiveRequestCount(menteeId: string): Promise<number> {
    try {
      const q = query(
        collection(db, COLLECTIONS.MATCH_REQUESTS),
        where('menteeId', '==', menteeId),
        where('status', '==', 'pending')
      );

      const snapshot = await getDocs(q);
      return snapshot.size;
    } catch (error) {
      console.error('Error getting active request count:', error);
      return 0;
    }
  }

  /**
   * Mevcut talep olup olmadığını kontrol eder
   */
  async getExistingRequest(menteeId: string, mentorId: string): Promise<MatchRequest | null> {
    try {
      const q = query(
        collection(db, COLLECTIONS.MATCH_REQUESTS),
        where('menteeId', '==', menteeId),
        where('mentorId', '==', mentorId)
      );

      const snapshot = await getDocs(q);
      
      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        return { id: doc.id, ...doc.data() } as MatchRequest;
      }
      
      return null;
    } catch (error) {
      console.error('Error checking existing request:', error);
      return null;
    }
  }

  /**
   * Menti'nin gönderdiği tüm talepleri getirir
   */
  async getMenteeRequests(menteeId: string): Promise<MatchRequest[]> {
    try {
      const q = query(
        collection(db, COLLECTIONS.MATCH_REQUESTS),
        where('menteeId', '==', menteeId),
        orderBy('createdAt', 'desc'),
        limit(20)
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
        respondedAt: doc.data().respondedAt?.toDate(),
      } as MatchRequest));
    } catch (error) {
      console.error('Error getting mentee requests:', error);
      return [];
    }
  }

  /**
   * Mentor'a gelen tüm talepleri getirir
   */
  async getMentorRequests(mentorId: string, status?: RequestStatus): Promise<MatchRequest[]> {
    try {
      let q = query(
        collection(db, COLLECTIONS.MATCH_REQUESTS),
        where('mentorId', '==', mentorId),
        orderBy('createdAt', 'desc'),
        limit(50)
      );

      if (status) {
        q = query(
          collection(db, COLLECTIONS.MATCH_REQUESTS),
          where('mentorId', '==', mentorId),
          where('status', '==', status),
          orderBy('createdAt', 'desc'),
          limit(50)
        );
      }

      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
        respondedAt: doc.data().respondedAt?.toDate(),
      } as MatchRequest));
    } catch (error) {
      console.error('Error getting mentor requests:', error);
      return [];
    }
  }

  /**
   * Bekleyen talepleri getirir (mentor için)
   */
  async getPendingRequests(mentorId: string): Promise<MatchRequest[]> {
    return this.getMentorRequests(mentorId, 'pending');
  }

  /**
   * Kabul edilmiş talepleri getirir (aktif mentorluk ilişkileri)
   */
  async getAcceptedRequests(userId: string, role: 'mentor' | 'mentee'): Promise<MatchRequest[]> {
    try {
      const field = role === 'mentor' ? 'mentorId' : 'menteeId';
      
      const q = query(
        collection(db, COLLECTIONS.MATCH_REQUESTS),
        where(field, '==', userId),
        where('status', '==', 'accepted'),
        orderBy('respondedAt', 'desc'),
        limit(20)
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
        respondedAt: doc.data().respondedAt?.toDate(),
      } as MatchRequest));
    } catch (error) {
      console.error('Error getting accepted requests:', error);
      return [];
    }
  }

  /**
   * Talebi iptal eder (sadece pending durumundayken)
   */
  async cancelRequest(requestId: string, menteeId: string): Promise<void> {
    try {
      const requestRef = doc(db, COLLECTIONS.MATCH_REQUESTS, requestId);
      const requestDoc = await getDoc(requestRef);

      if (!requestDoc.exists()) {
        throw new Error('Talep bulunamadı');
      }

      const requestData = requestDoc.data() as MatchRequest;
      
      // Yetki kontrolü
      if (requestData.menteeId !== menteeId) {
        throw new Error('Bu talebi iptal etme yetkiniz yok');
      }

      if (requestData.status !== 'pending') {
        throw new Error('Sadece bekleyen talepler iptal edilebilir');
      }

      await updateDoc(requestRef, {
        status: 'cancelled' as RequestStatus,
        respondedAt: Timestamp.now(),
      });

    } catch (error) {
      console.error('Error cancelling request:', error);
      throw error;
    }
  }

  /**
   * Talep istatistiklerini getirir
   */
  async getRequestStats(userId: string, role: 'mentor' | 'mentee'): Promise<{
    total: number;
    pending: number;
    accepted: number;
    rejected: number;
  }> {
    try {
      const field = role === 'mentor' ? 'mentorId' : 'menteeId';
      
      const q = query(
        collection(db, COLLECTIONS.MATCH_REQUESTS),
        where(field, '==', userId)
      );

      const snapshot = await getDocs(q);
      
      let total = 0;
      let pending = 0;
      let accepted = 0;
      let rejected = 0;

      snapshot.docs.forEach(doc => {
        const data = doc.data();
        total++;
        
        switch (data.status) {
          case 'pending':
            pending++;
            break;
          case 'accepted':
            accepted++;
            break;
          case 'rejected':
            rejected++;
            break;
        }
      });

      return { total, pending, accepted, rejected };
    } catch (error) {
      console.error('Error getting request stats:', error);
      return { total: 0, pending: 0, accepted: 0, rejected: 0 };
    }
  }

  /**
   * Belirtilen tarih aralığındaki talepleri getirir
   */
  async getRequestsByDateRange(
    userId: string, 
    role: 'mentor' | 'mentee',
    startDate: Date,
    endDate: Date
  ): Promise<MatchRequest[]> {
    try {
      const field = role === 'mentor' ? 'mentorId' : 'menteeId';
      
      const q = query(
        collection(db, COLLECTIONS.MATCH_REQUESTS),
        where(field, '==', userId),
        where('createdAt', '>=', Timestamp.fromDate(startDate)),
        where('createdAt', '<=', Timestamp.fromDate(endDate)),
        orderBy('createdAt', 'desc')
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
        respondedAt: doc.data().respondedAt?.toDate(),
      } as MatchRequest));
    } catch (error) {
      console.error('Error getting requests by date range:', error);
      return [];
    }
  }
}

// Singleton instance export
export const requestService = new RequestService();