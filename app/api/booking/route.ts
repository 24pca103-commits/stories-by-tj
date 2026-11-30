import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      fullName, 
      email, 
      whatsappNumber, 
      category, 
      eventDate, 
      eventLocation, 
      packageSelection, 
      additionalRequirements 
    } = body;

    if (!fullName || !email || !whatsappNumber || !category || !eventDate || !eventLocation) {
      return NextResponse.json(
        { error: 'Missing mandatory reservation parameters' },
        { status: 400 }
      );
    }

    // Generate unique luxury reference number
    const bookingId = `LMR-${Date.now().toString().slice(-6)}`;

    // In MongoDB backend phase, we would execute:
    // await db.collection('bookings').insertOne({ bookingId, ...body, createdAt: new Date() });

    return NextResponse.json(
      {
        success: true,
        bookingId,
        message: 'Commission dossier successfully logged and queued for Concierge review.',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Booking API Error:', error);
    return NextResponse.json(
      { error: 'Internal Atelier Server Error' },
      { status: 500 }
    );
  }
}
