interface Props {
  name: string;
  avatarUrl: string;
  bio: string | null;
  location: string | null;
  username: string;
}

export default function PortfolioHero({ name, avatarUrl, bio, location, username }: Props) {
  return (
    <section className="min-h-[60vh] flex items-center justify-center px-6 pt-20">
      <div className="text-center max-w-2xl">
        <div className="relative inline-block mb-6">
          <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-white/20 mx-auto">
            <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full border-4 border-[#0a0a12]" />
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-3 gradient-text">
          {name || username}
        </h1>
        <p className="text-lg text-white/50 mb-4">{username}</p>

        {bio && (
          <p className="text-white/60 max-w-lg mx-auto mb-6 leading-relaxed">{bio}</p>
        )}

        <div className="flex items-center justify-center gap-6 text-sm text-white/40">
          {location && (
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {location}
            </span>
          )}
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            className="flex items-center gap-1.5 hover:text-white/60 transition-colors"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
