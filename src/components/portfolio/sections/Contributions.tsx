'use client';

import { useState, useEffect } from 'react';
import ContributionGraph from '@/components/portfolio/shared/ContributionGraph';
import { ContributionDay } from '@/lib/github';

interface Props {
  username: string;
}

export default function PortfolioContributions({ username }: Props) {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/github/contributions`)
      .then(res => res.json())
      .then((data: ContributionDay[]) => {
        if (Array.isArray(data)) setDays(data.slice(-364));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (days.length === 0 && !loading) return null;

  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-8 gradient-text">Contribuciones</h2>
        {loading ? (
          <div className="h-32 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <ContributionGraph days={days} />
        )}
      </div>
    </section>
  );
}
