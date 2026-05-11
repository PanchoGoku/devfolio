import LanguageBar from '@/components/portfolio/shared/LanguageBar';

interface Props {
  skills: { name: string; percentage: number; color: string }[];
}

export default function PortfolioSkills({ skills }: Props) {
  if (!skills || skills.length === 0) return null;

  const languages: Record<string, number> = {};
  skills.forEach(s => { languages[s.name] = s.percentage; });

  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-8 gradient-text">Tecnologías</h2>
        <LanguageBar languages={languages} />
      </div>
    </section>
  );
}
