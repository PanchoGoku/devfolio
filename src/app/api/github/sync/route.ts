import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSupabase } from '@/lib/supabase';
import { fetchGitHubProfile, fetchGitHubRepos, fetchAllLanguages, fetchContributions } from '@/lib/github';

const LANG_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
  Java: '#b07219', Go: '#00ADD8', Rust: '#dea584',
  'C++': '#f34b7d', C: '#555555', Ruby: '#701516',
  PHP: '#4F5D95', Swift: '#F05138', Kotlin: '#A97BFF',
  Dart: '#00B4AB', Shell: '#89e051', HTML: '#e34c26',
  CSS: '#563d7c', Scala: '#c22d40', Lua: '#000080',
  R: '#198ce7', Haskell: '#5e5086', Elixir: '#6e4a7e',
  Clojure: '#db5855', Erlang: '#b83998',
};

export async function POST() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('github_token')?.value;
    const userCookie = cookieStore.get('github_user')?.value;

    if (!token || !userCookie) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    const user = JSON.parse(userCookie);
    const supabase = getSupabase();

    const { data: dbUser } = await supabase
      .from('users')
      .select('id')
      .eq('github_id', user.id)
      .single();

    if (!dbUser) {
      return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });
    }

    const profile = await fetchGitHubProfile(token);
    const repos = await fetchGitHubRepos(token, user.login);
    const languages = await fetchAllLanguages(token, user.login, repos);
    const contributions = await fetchContributions(token, user.login);

    // Upsert repos
    const nonForkRepos = repos.filter(r => !r.fork && !r.private);
    for (const repo of nonForkRepos) {
      await supabase.from('repos').upsert({
        user_id: dbUser.id,
        github_id: repo.id,
        name: repo.name,
        description: repo.description || '',
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        topics: repo.topics || [],
        is_private: false,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id,github_id' });
    }

    // Upsert skills from languages
    for (const [lang, pct] of Object.entries(languages)) {
      await supabase.from('skills').upsert({
        user_id: dbUser.id,
        name: lang,
        percentage: pct,
        color: LANG_COLORS[lang] || '#888',
        category: 'language',
      }, { onConflict: 'user_id,name' });
    }

    // Add top frameworks/tools from repo topics
    const topicCounts: Record<string, number> = {};
    for (const repo of nonForkRepos) {
      for (const topic of repo.topics || []) {
        topicCounts[topic] = (topicCounts[topic] || 0) + 1;
      }
    }

    const topTopics = Object.entries(topicCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);

    for (const [topic] of topTopics) {
      const exists = await supabase
        .from('skills')
        .select('id')
        .eq('user_id', dbUser.id)
        .eq('name', topic)
        .single();

      if (!exists.data) {
        await supabase.from('skills').insert({
          user_id: dbUser.id,
          name: topic,
          percentage: 0,
          color: '#6b7280',
          category: 'framework',
        });
      }
    }

    return NextResponse.json({
      success: true,
      stats: {
        repos: nonForkRepos.length,
        languages: Object.keys(languages).length,
        contributions: contributions.length,
      },
    });
  } catch (error) {
    console.error('Sync error:', error);
    return NextResponse.json({ error: 'Error al sincronizar' }, { status: 500 });
  }
}
