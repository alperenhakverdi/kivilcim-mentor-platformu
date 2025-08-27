import { NextRequest, NextResponse } from 'next/server';
import { matchingService } from '@/services/matching';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const menteeId = searchParams.get('menteeId');

    if (!menteeId) {
      return NextResponse.json(
        { error: 'Mentee ID gereklidir' },
        { status: 400 }
      );
    }

    const suggestions = await matchingService.findMentorsForMentee(menteeId);

    return NextResponse.json({
      success: true,
      data: suggestions,
      count: suggestions.length
    });

  } catch (error: any) {
    console.error('Matching suggestion API error:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Mentor önerileri getirilirken hata oluştu' 
      },
      { status: 500 }
    );
  }
}

// POST endpoint for triggering AI matching with custom parameters
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { menteeId, filters } = body;

    if (!menteeId) {
      return NextResponse.json(
        { error: 'Mentee ID gereklidir' },
        { status: 400 }
      );
    }

    // TODO: Apply custom filters to matching algorithm
    const suggestions = await matchingService.findMentorsForMentee(menteeId);

    return NextResponse.json({
      success: true,
      data: suggestions,
      count: suggestions.length,
      filters: filters || {}
    });

  } catch (error: any) {
    console.error('Matching suggestion POST API error:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Mentor önerileri getirilirken hata oluştu' 
      },
      { status: 500 }
    );
  }
}