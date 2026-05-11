interface Props {
  languages: Record<string, number>;
}

const LANG_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  Go: '#00ADD8',
  Rust: '#dea584',
  'C++': '#f34b7d',
  C: '#555555',
  Ruby: '#701516',
  PHP: '#4F5D95',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  Shell: '#89e051',
  HTML: '#e34c26',
  CSS: '#563d7c',
};

export default function LanguageBar({ languages }: Props) {
  const entries = Object.entries(languages).slice(0, 8);
  const total = entries.reduce((acc, [, v]) => acc + v, 0);

  return (
    <div className="space-y-3">
      <div className="flex h-3 rounded-full overflow-hidden">
        {entries.map(([lang, pct]) => (
          <div
            key={lang}
            style={{
              width: `${(pct / total) * 100}%`,
              backgroundColor: LANG_COLORS[lang] || '#666',
            }}
            title={`${lang}: ${pct}%`}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        {entries.map(([lang, pct]) => (
          <div key={lang} className="flex items-center gap-1.5 text-xs text-white/50">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: LANG_COLORS[lang] || '#666' }}
            />
            <span>{lang}</span>
            <span>{pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
