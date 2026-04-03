import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

// [Week 2 Day 3] On-demand revalidation webhook
export async function POST(req: NextRequest) {
  const { path, token } = await req.json();

  if (token !== process.env.REVALIDATE_TOKEN) {
    return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
  }

  try {
    if (path) {
      revalidatePath(path);
    }
    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch (err) {
    return NextResponse.json({ message: 'Error revalidating' }, { status: 500 });
  }
}
