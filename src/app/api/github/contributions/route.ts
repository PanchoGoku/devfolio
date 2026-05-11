import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { fetchContributions } from '@/lib/github';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('github_token')?.value;
    const userCookie = cookieStore.get('github_user')?.value;

    if (!token || !userCookie) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    const user = JSON.parse(userCookie);
    const contributions = await fetchContributions(token, user.login);
    return NextResponse.json(contributions);
  } catch (error) {
    console.error('Error fetching contributions:', error);
    return NextResponse.json({ error: 'Error al obtener contribuciones' }, { status: 500 });
  }
}
