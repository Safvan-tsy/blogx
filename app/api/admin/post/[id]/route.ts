import { NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/admin-auth';
import { db } from '@/lib/db';

export async function DELETE(req: Request) {
  try {
    const auth = await getAdminUser();
    if (auth.response) return auth.response;

    const id = Number(req.url.split('post/')[1]);

    await db.post.delete({
      where: { id },
    });

    return NextResponse.json({ status: 'success' }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        message: 'Something went wrong',
        error,
      },
      { status: 500 },
    );
  }
}
