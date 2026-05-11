import { NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase';
import { getOctokit } from '@/lib/github';

export async function POST(request: Request) {
  const body = await request.json();
  const supabase = getSupabase();
  const githubUsername = body.repository?.owner?.login;

  if (!githubUsername) {
    return NextResponse.json({ error: 'No username' }, { status: 400 });
  }

  const { data: user } = await supabase
    .from('users')
    .select('*')
    .eq('username', githubUsername)
    .single();

  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  const repoData = body.repository;
  if (!repoData) return NextResponse.json({ error: 'No repo data' }, { status: 400 });

  const { error } = await supabase.from('repos').upsert({
    user_id: user.id,
    github_id: repoData.id,
    name: repoData.name,
    description: repoData.description,
    language: repoData.language,
    stars: repoData.stargazers_count,
    forks: repoData.forks_count,
    topics: repoData.topics || [],
    is_private: repoData.private,
    updated_at: new Date().toISOString(),
  }, { onConflict: 'user_id,github_id' });

  if (error) console.error('Webhook upsert error:', error);

  return NextResponse.json({ received: true });
}
