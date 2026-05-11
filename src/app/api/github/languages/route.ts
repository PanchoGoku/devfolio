import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { fetchGitHubRepos, fetchAllLanguages } from '@/lib/github';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('github_token')?.value;
    const userCookie = cookieStore.get('github_user')?.value;

    if (!token || !userCookie) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    const user = JSON.parse(userCookie);
    const repos = await fetchGitHubRepos(token, user.login);
    const languages = await fetchAllLanguages(token, user.login, repos);
    return NextResponse.json(languages);
  } catch (error) {
    console.error('Error fetching languages:', error);
    return NextResponse.json({ error: 'Error al obtener lenguajes' }, { status: 500 });
  }
}
