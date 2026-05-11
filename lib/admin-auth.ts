import { User } from '@prisma/client';
import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';

type AdminAuthResult =
  | {
      response: NextResponse;
      user?: never;
    }
  | {
      response?: never;
      user: User;
    };

export async function getAdminUser(): Promise<AdminAuthResult> {
  const session = await getServerSession(authOptions);
  const username = session?.user?.username;

  if (!username) {
    return {
      response: NextResponse.json({ message: 'Invalid User' }, { status: 403 }),
    };
  }

  const user = await db.user.findUnique({ where: { username } });

  if (!user) {
    return {
      response: NextResponse.json({ message: 'No user found with that token' }, { status: 404 }),
    };
  }

  return { user };
}
