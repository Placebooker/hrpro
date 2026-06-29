import { NextResponse } from 'next/server';
import { db } from '../../../../lib/firebase';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> | { id: string } }
) {
  try {
    // Await params if it's a promise (Next.js 15+ behavior)
    const resolvedParams = await Promise.resolve(params);
    const id = resolvedParams.id;

    const doc = await db.collection('images').doc(id).get();
    
    if (!doc.exists) {
      return new NextResponse('Image not found', { status: 404 });
    }

    const data = doc.data();
    if (!data || !data.data) {
      return new NextResponse('Invalid image data', { status: 500 });
    }

    const buffer = Buffer.from(data.data, 'base64');
    
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': data.contentType || 'image/jpeg',
        // Aggressively cache the image in the browser and CDN for 1 year
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    console.error('Error fetching image from Firestore:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
