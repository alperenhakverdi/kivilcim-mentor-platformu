import { NextRequest, NextResponse } from 'next/server';
import { requestService } from '@/services/requests';
import { notificationService } from '@/services/notifications';

// GET - Kullanıcının taleplerine gore liste
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const role = searchParams.get('role') as 'mentor' | 'mentee';
    const status = searchParams.get('status');

    if (!userId || !role) {
      return NextResponse.json(
        { error: 'User ID ve role gereklidir' },
        { status: 400 }
      );
    }

    let requests;
    
    if (role === 'mentor') {
      if (status) {
        requests = await requestService.getMentorRequests(userId, status as any);
      } else {
        requests = await requestService.getMentorRequests(userId);
      }
    } else {
      requests = await requestService.getMenteeRequests(userId);
    }

    return NextResponse.json({
      success: true,
      data: requests,
      count: requests.length
    });

  } catch (error: any) {
    console.error('Get requests API error:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Talepler getirilirken hata oluştu' 
      },
      { status: 500 }
    );
  }
}

// POST - Yeni talep oluştur
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { menteeId, mentorId, message } = body;

    if (!menteeId || !mentorId) {
      return NextResponse.json(
        { error: 'Mentee ID ve Mentor ID gereklidir' },
        { status: 400 }
      );
    }

    const requestId = await requestService.sendMatchRequest(
      menteeId,
      mentorId,
      message
    );

    // Mentora bildirim gönder
    try {
      await notificationService.sendNewRequestNotification(mentorId, menteeId);
    } catch (notifError) {
      console.error('Notification error:', notifError);
      // Bildirim hatası talep oluşturma işlemini durdurmaz
    }

    return NextResponse.json({
      success: true,
      data: {
        requestId,
        message: 'Mentorluk talebi başarıyla gönderildi'
      }
    });

  } catch (error: any) {
    console.error('Create request API error:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Talep gönderilirken hata oluştu' 
      },
      { status: 400 }
    );
  }
}