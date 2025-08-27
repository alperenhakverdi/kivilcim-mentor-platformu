import { NextRequest, NextResponse } from 'next/server';
import { requestService } from '@/services/requests';
import { notificationService } from '@/services/notifications';

interface RouteParams {
  params: {
    requestId: string;
  };
}

// PATCH - Talebi yanıtla (kabul/red) veya iptal et
export async function PATCH(
  request: NextRequest, 
  { params }: RouteParams
) {
  try {
    const { requestId } = params;
    const body = await request.json();
    const { action, userId, response } = body;

    if (!action || !userId) {
      return NextResponse.json(
        { error: 'Action ve User ID gereklidir' },
        { status: 400 }
      );
    }

    if (action === 'respond') {
      // Mentor talebi yanıtlıyor
      if (!response || !['accepted', 'rejected'].includes(response)) {
        return NextResponse.json(
          { error: 'Geçerli bir yanıt (accepted/rejected) gereklidir' },
          { status: 400 }
        );
      }

      await requestService.respondToRequest(requestId, userId, response);

      // Mentiye bildirim gönder
      try {
        // Talep detaylarını al
        const [mentorRequests] = await Promise.all([
          requestService.getMentorRequests(userId)
        ]);
        
        const request = mentorRequests.find(r => r.id === requestId);
        if (request) {
          await notificationService.sendRequestResponseNotification(
            request.menteeId,
            userId,
            response
          );
        }
      } catch (notifError) {
        console.error('Notification error:', notifError);
      }

      return NextResponse.json({
        success: true,
        data: {
          message: response === 'accepted' 
            ? 'Talep başarıyla kabul edildi' 
            : 'Talep reddedildi'
        }
      });

    } else if (action === 'cancel') {
      // Menti talebi iptal ediyor
      await requestService.cancelRequest(requestId, userId);

      return NextResponse.json({
        success: true,
        data: {
          message: 'Talep başarıyla iptal edildi'
        }
      });

    } else {
      return NextResponse.json(
        { error: 'Geçersiz action. respond veya cancel olmalıdır' },
        { status: 400 }
      );
    }

  } catch (error: any) {
    console.error('Request action API error:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'İşlem gerçekleştirilirken hata oluştu' 
      },
      { status: 400 }
    );
  }
}

// DELETE - Talebi sil (sadece iptal edilmiş veya reddedilmiş talepler)
export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { requestId } = params;
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID gereklidir' },
        { status: 400 }
      );
    }

    // Bu fonksiyon şu an için basit bir implementasyon
    // Gerçek uygulamada sadece belirli durumlarda silme izni verilmeli
    
    return NextResponse.json({
      success: true,
      data: {
        message: 'Talep silme işlemi şu an desteklenmiyor'
      }
    }, { status: 501 }); // Not Implemented

  } catch (error: any) {
    console.error('Delete request API error:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Talep silinirken hata oluştu' 
      },
      { status: 500 }
    );
  }
}