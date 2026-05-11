import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSupabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get('github_user')?.value;
    if (!userCookie) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

    const user = JSON.parse(userCookie);
    const body = await request.json();

    const supabase = getSupabase();
    const { data: dbUser } = await supabase
      .from('users')
      .select('id')
      .eq('github_id', user.id)
      .single();

    if (!dbUser) return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });

    await supabase
      .from('portfolios')
      .update({
        featured_repos: body.featured_repos || [],
        theme: body.theme,
        custom_domain: body.custom_domain,
        show_contributions: body.show_contributions,
        show_skills: body.show_skills,
        settings: body.settings,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', dbUser.id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating portfolio:', error);
    return NextResponse.json({ error: 'Error al actualizar' }, { status: 500 });
  }
}
