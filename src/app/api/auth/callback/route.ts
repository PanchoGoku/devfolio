import { NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${process.env.GITHUB_CLIENT_ID}&scope=repo,user,read:org&redirect_uri=${process.env.NEXT_PUBLIC_SITE_URL}/api/auth/callback`;
    return NextResponse.redirect(githubAuthUrl);
  }

  try {
    const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      }),
    });

    const tokenData = await tokenResponse.json();
    const accessToken = tokenData.access_token;

    const userResponse = await fetch('https://api.github.com/user', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const githubUser = await userResponse.json();

    const supabase = getSupabase();
    const { data: existing } = await supabase
      .from('users')
      .select('*')
      .eq('github_id', githubUser.id)
      .single();

    if (existing) {
      await supabase
        .from('users')
        .update({
          name: githubUser.name,
          avatar_url: githubUser.avatar_url,
          bio: githubUser.bio,
          location: githubUser.location,
          email: githubUser.email,
          updated_at: new Date().toISOString(),
        })
        .eq('github_id', githubUser.id);
    } else {
      await supabase.from('users').insert({
        github_id: githubUser.id,
        username: githubUser.login,
        email: githubUser.email,
        name: githubUser.name,
        avatar_url: githubUser.avatar_url,
        bio: githubUser.bio,
        location: githubUser.location,
        plan: 'free',
      });

      await supabase.from('portfolios').insert({
        user_id: githubUser.id,
        theme: 'cosmic',
        subdomain: githubUser.login,
        featured_repos: [],
        show_contributions: true,
        show_skills: true,
        settings: {},
      });
    }

    const response = NextResponse.redirect(new URL('/dashboard?sync=true', request.url));
    response.cookies.set('github_token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 30,
      path: '/',
    });
    response.cookies.set('github_user', JSON.stringify({ id: githubUser.id, login: githubUser.login }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 30,
      path: '/',
    });

    fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/github/sync`, {
      method: 'POST',
      headers: { Cookie: `github_token=${accessToken}; github_user=${encodeURIComponent(JSON.stringify({ id: githubUser.id, login: githubUser.login }))}` },
    }).catch(() => {});

    return response;
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.redirect(new URL('/?error=auth', request.url));
  }
}
