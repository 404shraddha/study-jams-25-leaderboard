import { Player } from '../types';

interface LeaderboardRowProps {
  player: Player;
  index: number;
}

export function LeaderboardRow({ player, index }: LeaderboardRowProps) {
  const getRankColor = (rank: number) => {
    if (rank <= 3) return 'text-yellow-400';
    if (rank <= 10) return 'text-emerald-400';
    return 'text-cyan-400';
  };

  const delay = `${index * 0.05}s`;

  return (
    <div
      className="bg-[#12161C] border border-[#1E2230] rounded-lg p-4 mb-3
                 hover:shadow-[0_4px_20px_rgba(77,150,255,0.2)] hover:-translate-y-1
                 transition-all duration-300 animate-fade-in backdrop-blur-sm"
      style={{ animationDelay: delay }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6 flex-1">
          <div className={`text-2xl font-bold w-12 ${getRankColor(player.rank)}`}>
            #{player.rank}
          </div>

          <div className="flex-1">
            <div className="text-lg font-medium text-[#E5E5E5] mb-1">{player.name}</div>
            <div className="text-sm text-[#9AA0A6]">{player.title}</div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-2xl font-bold text-[#4D96FF]">
            {player.xp.toLocaleString()}
          </div>
          <div className="text-xs text-[#9AA0A6]">XP</div>
        </div>
      </div>
    </div>
  );
}
