import ProjectCard from '@/components/portfolio/shared/ProjectCard';

interface Repo {
  github_id: number;
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
}

interface Props {
  repos: Repo[];
  featuredIds: number[];
}

export default function PortfolioProjects({ repos, featuredIds }: Props) {
  const projects = featuredIds.length > 0
    ? repos.filter(r => featuredIds.includes(r.github_id))
    : repos.slice(0, 6);

  if (projects.length === 0) return null;

  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-8 gradient-text">Proyectos</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {projects.map((repo) => (
            <ProjectCard
              key={repo.github_id}
              name={repo.name}
              description={repo.description}
              language={repo.language}
              stars={repo.stars}
              forks={repo.forks}
              topics={repo.topics}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
