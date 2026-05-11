import { ContributionDay } from '@/lib/github';

interface Props {
  days: ContributionDay[];
}

export default function ContributionGraph({ days }: Props) {
  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  const levels: Record<number, string> = {
    0: 'bg-white/[0.03]',
    1: 'bg-green-500/20',
    2: 'bg-green-500/40',
    3: 'bg-green-500/60',
    4: 'bg-green-500/80',
  };

  return (
    <div className="flex gap-0.5 overflow-x-auto pb-2">
      {weeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-0.5">
          {week.map((day, di) => (
            <div
              key={di}
              className={`w-3 h-3 rounded-sm ${levels[day.level] || levels[0]}`}
              title={`${day.count} contributions on ${day.date}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
