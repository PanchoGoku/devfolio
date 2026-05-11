import { getSupabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import PortfolioWrapper from '@/components/portfolio/PortfolioWrapper';
import PortfolioHero from '@/components/portfolio/sections/Hero';
import PortfolioSkills from '@/components/portfolio/sections/Skills';
import PortfolioProjects from '@/components/portfolio/sections/Projects';
import PortfolioContributions from '@/components/portfolio/sections/Contributions';

export async function generateMetadata({ params }: { params: Promise<{ username: string }> }) {
  const supabase = getSupabase();
  const { username } = await params;
  const { data: user } = await supabase
    .from('users').select('name, bio, avatar_url')
    .eq('username', username)
    .single();

  if (!user) return { title: 'Usuario no encontrado - DevFolio' };

  return {
    title: `${user.name || username} - Developer Portfolio`,
    description: user.bio || `Portfolio de ${username}`,
    openGraph: {
      title: `${user.name || username} - Developer Portfolio`,
      description: user.bio || `Portfolio de ${username}`,
      images: user.avatar_url ? [user.avatar_url] : [],
    },
  };
}

export default async function PortfolioPage({ params }: { params: Promise<{ username: string }> }) {
  const supabase = getSupabase();
  const { username } = await params;

  const { data: user } = await supabase
    .from('users').select('*')
    .eq('username', username)
    .single();

  if (!user) notFound();

  const { data: portfolio } = await supabase
    .from('portfolios').select('*')
    .eq('user_id', user.id)
    .single();

  const { data: repos } = await supabase
    .from('repos').select('*')
    .eq('user_id', user.id)
    .order('stars', { ascending: false })
    .limit(20);

  const { data: skills } = await supabase
    .from('skills').select('*')
    .eq('user_id', user.id)
    .order('percentage', { ascending: false });

  const currentTheme = portfolio?.theme || 'cosmic';

  return (
    <PortfolioWrapper theme={currentTheme}>
      <PortfolioHero
        name={user.name || ''}
        avatarUrl={user.avatar_url || ''}
        bio={user.bio}
        location={user.location}
        username={user.username}
      />

      {skills && skills.length > 0 && (
        <PortfolioSkills skills={skills} />
      )}

      {repos && repos.length > 0 && (
        <PortfolioProjects
          repos={repos}
          featuredIds={portfolio?.featured_repos || []}
        />
      )}

      <PortfolioContributions username={username} />

      <footer className="py-8 px-6 text-center">
        <p className="text-white/30 text-xs">
          Portfolio generado por <a href="/" className="text-amber-400/50 hover:text-amber-400 transition-colors">DevFolio</a>
        </p>
      </footer>
    </PortfolioWrapper>
  );
}
