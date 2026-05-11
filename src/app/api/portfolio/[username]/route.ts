import { NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  try {
    const supabase = getSupabase();
    const { username } = await params;

    const { data: user } = await supabase
      .from('users')
      .select('*')
      .eq('username', username)
      .single();

    if (!user) {
      return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });
    }

    const { data: portfolio } = await supabase
      .from('portfolios')
      .select('*')
      .eq('user_id', user.id)
      .single();

    const { data: repos } = await supabase
      .from('repos')
      .select('*')
      .eq('user_id', user.id)
      .order('stars', { ascending: false })
      .limit(20);

    const { data: skills } = await supabase
      .from('skills')
      .select('*')
      .eq('user_id', user.id)
      .order('percentage', { ascending: false });

    return NextResponse.json({
      user,
      portfolio,
      repos,
      skills,
    });
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    return NextResponse.json({ error: 'Error al cargar portfolio' }, { status: 500 });
  }
}
