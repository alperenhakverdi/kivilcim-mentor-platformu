import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc,
  query, 
  where, 
  getDocs, 
  orderBy,
  limit,
  Timestamp,
  deleteDoc
} from 'firebase/firestore';
import { db } from './firebase';
import { COLLECTIONS } from '@/constants';

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'match_request' | 'match_response';
  read: boolean;
  createdAt: Date;
  data?: Record<string, any>; // Additional data for specific notification types
}

export class NotificationService {
  /**
   * Yeni bildirim oluşturur
   */
  async createNotification(
    userId: string,
    title: string,
    message: string,
    type: Notification['type'] = 'info',
    data?: Record<string, any>
  ): Promise<string> {
    try {
      const notificationData = {
        userId,
        title,
        message,
        type,
        read: false,
        createdAt: Timestamp.now(),
        data: data || {}
      };

      const docRef = await addDoc(collection(db, COLLECTIONS.NOTIFICATIONS), notificationData);
      return docRef.id;
    } catch (error) {
      console.error('Error creating notification:', error);
      throw error;
    }
  }

  /**
   * Yeni mentorluk talebi bildirimi gönderir
   */
  async sendNewRequestNotification(mentorId: string, menteeId: string): Promise<void> {
    try {
      await this.createNotification(
        mentorId,
        'Yeni Mentorluk Talebi! 🎯',
        'Size yeni bir mentorluk talebi geldi. İncelemek için dashboard\'unuzu kontrol edin.',
        'match_request',
        {
          menteeId,
          action: 'new_request'
        }
      );
    } catch (error) {
      console.error('Error sending new request notification:', error);
    }
  }

  /**
   * Mentorluk talebi yanıt bildirimi gönderir
   */
  async sendRequestResponseNotification(
    menteeId: string, 
    mentorId: string, 
    response: 'accepted' | 'rejected'
  ): Promise<void> {
    try {
      const isAccepted = response === 'accepted';
      
      await this.createNotification(
        menteeId,
        isAccepted ? 'Talep Kabul Edildi! 🎉' : 'Talep Yanıtlandı',
        isAccepted 
          ? 'Tebrikler! Mentorluk talebiniz kabul edildi. Şimdi mentorunuzla iletişime geçebilirsiniz.'
          : 'Mentorluk talebiniz yanıtlandı. Başka mentorlarla da iletişime geçmeyi deneyebilirsiniz.',
        isAccepted ? 'success' : 'info',
        {
          mentorId,
          response,
          action: 'request_response'
        }
      );
    } catch (error) {
      console.error('Error sending request response notification:', error);
    }
  }

  /**
   * Kullanıcının bildirimlerini getirir
   */
  async getUserNotifications(userId: string, limitCount: number = 20): Promise<Notification[]> {
    try {
      const q = query(
        collection(db, COLLECTIONS.NOTIFICATIONS),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc'),
        limit(limitCount)
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate()
      } as Notification));
    } catch (error) {
      console.error('Error getting user notifications:', error);
      return [];
    }
  }

  /**
   * Okunmamış bildirimleri getirir
   */
  async getUnreadNotifications(userId: string): Promise<Notification[]> {
    try {
      const q = query(
        collection(db, COLLECTIONS.NOTIFICATIONS),
        where('userId', '==', userId),
        where('read', '==', false),
        orderBy('createdAt', 'desc'),
        limit(50)
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate()
      } as Notification));
    } catch (error) {
      console.error('Error getting unread notifications:', error);
      return [];
    }
  }

  /**
   * Okunmamış bildirim sayısını getirir
   */
  async getUnreadCount(userId: string): Promise<number> {
    try {
      const unreadNotifications = await this.getUnreadNotifications(userId);
      return unreadNotifications.length;
    } catch (error) {
      console.error('Error getting unread count:', error);
      return 0;
    }
  }

  /**
   * Bildirimi okundu olarak işaretler
   */
  async markAsRead(notificationId: string): Promise<void> {
    try {
      const notificationRef = doc(db, COLLECTIONS.NOTIFICATIONS, notificationId);
      await updateDoc(notificationRef, {
        read: true
      });
    } catch (error) {
      console.error('Error marking notification as read:', error);
      throw error;
    }
  }

  /**
   * Tüm bildirimleri okundu olarak işaretler
   */
  async markAllAsRead(userId: string): Promise<void> {
    try {
      const unreadNotifications = await this.getUnreadNotifications(userId);
      
      const updatePromises = unreadNotifications.map(notification =>
        this.markAsRead(notification.id)
      );

      await Promise.all(updatePromises);
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
      throw error;
    }
  }

  /**
   * Bildirimi siler
   */
  async deleteNotification(notificationId: string): Promise<void> {
    try {
      const notificationRef = doc(db, COLLECTIONS.NOTIFICATIONS, notificationId);
      await deleteDoc(notificationRef);
    } catch (error) {
      console.error('Error deleting notification:', error);
      throw error;
    }
  }

  /**
   * Kullanıcının tüm bildirimlerini siler
   */
  async deleteAllNotifications(userId: string): Promise<void> {
    try {
      const userNotifications = await this.getUserNotifications(userId, 1000); // Get all
      
      const deletePromises = userNotifications.map(notification =>
        this.deleteNotification(notification.id)
      );

      await Promise.all(deletePromises);
    } catch (error) {
      console.error('Error deleting all notifications:', error);
      throw error;
    }
  }

  /**
   * Profil tamamlama hatırlatması gönderir
   */
  async sendProfileCompletionReminder(userId: string): Promise<void> {
    try {
      await this.createNotification(
        userId,
        'Profilinizi Tamamlayın! 📝',
        'Daha iyi mentor eşleşmeleri için profilinizi tamamlamayı unutmayın.',
        'warning',
        {
          action: 'complete_profile'
        }
      );
    } catch (error) {
      console.error('Error sending profile completion reminder:', error);
    }
  }

  /**
   * Mentorluk süreci hatırlatması gönderir
   */
  async sendMentorshipReminder(userId: string, mentorshipType: 'mentor' | 'mentee'): Promise<void> {
    try {
      const isMentor = mentorshipType === 'mentor';
      
      await this.createNotification(
        userId,
        isMentor ? 'Mentilerinizi Kontrol Edin! 👥' : 'Mentorunuzla İletişimde Kalın! 🤝',
        isMentor 
          ? 'Mentilerinizle düzenli iletişim kurarak onlara daha iyi rehberlik edebilirsiniz.'
          : 'Mentorunuzla düzenli görüşmeler yaparak kariyer hedeflerinize daha hızlı ulaşabilirsiniz.',
        'info',
        {
          action: 'mentorship_reminder',
          type: mentorshipType
        }
      );
    } catch (error) {
      console.error('Error sending mentorship reminder:', error);
    }
  }

  /**
   * Sistem bildirimi gönderir (tüm kullanıcılara)
   */
  async sendSystemNotification(
    title: string,
    message: string,
    type: Notification['type'] = 'info'
  ): Promise<void> {
    try {
      // Bu fonksiyon gerçek uygulamada batch operations kullanmalı
      // Şimdilik örnek implementasyon
      console.log('System notification would be sent:', { title, message, type });
      
      // TODO: Implement batch notification sending
      // const usersQuery = query(collection(db, COLLECTIONS.USERS));
      // const usersSnapshot = await getDocs(usersQuery);
      // 
      // const notificationPromises = usersSnapshot.docs.map(userDoc =>
      //   this.createNotification(userDoc.id, title, message, type)
      // );
      // 
      // await Promise.all(notificationPromises);
    } catch (error) {
      console.error('Error sending system notification:', error);
    }
  }

  /**
   * Eski bildirimleri temizler (30 günden eski)
   */
  async cleanupOldNotifications(): Promise<void> {
    try {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const q = query(
        collection(db, COLLECTIONS.NOTIFICATIONS),
        where('createdAt', '<', Timestamp.fromDate(thirtyDaysAgo)),
        limit(100) // Batch size
      );

      const snapshot = await getDocs(q);
      
      const deletePromises = snapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deletePromises);

      console.log(`Cleaned up ${snapshot.docs.length} old notifications`);
    } catch (error) {
      console.error('Error cleaning up old notifications:', error);
    }
  }
}

// Singleton instance export
export const notificationService = new NotificationService();