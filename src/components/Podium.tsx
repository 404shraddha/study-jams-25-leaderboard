import { Trophy } from 'lucide-react';
import { Player } from '../types';

interface PodiumProps {
  players: Player[];
}

export function Podium({ players }: PodiumProps) {
  const [first, second, third] = players;

  if (!first || !second || !third) return null;

  return (
    <div className="flex items-end justify-center gap-8 mb-16 perspective-1000">
      <PodiumPlace player={second} height="200px" color="silver" position="left" />
      <PodiumPlace player={first} height="260px" color="gold" position="center" />
      <PodiumPlace player={third} height="160px" color="bronze" position="right" />
    </div>
  );
}

interface PodiumPlaceProps {
  player: Player;
  height: string;
  color: 'gold' | 'silver' | 'bronze';
  position: 'left' | 'center' | 'right';
}

function PodiumPlace({ player, height, color, position }: PodiumPlaceProps) {
  const colorMap = {
    gold: {
      gradient: 'from-yellow-400 via-amber-400 to-yellow-600',
      glow: 'shadow-[0_0_40px_rgba(255,209,102,0.5)]',
      text: 'text-yellow-400',
      trophy: 'text-yellow-400 drop-shadow-[0_0_12px_rgba(255,209,102,0.8)]',
    },
    silver: {
      gradient: 'from-gray-300 via-gray-200 to-gray-400',
      glow: 'shadow-[0_0_30px_rgba(192,192,192,0.4)]',
      text: 'text-gray-300',
      trophy: 'text-gray-300 drop-shadow-[0_0_12px_rgba(192,192,192,0.8)]',
    },
    bronze: {
      gradient: 'from-amber-600 via-orange-400 to-amber-700',
      glow: 'shadow-[0_0_30px_rgba(212,163,115,0.4)]',
      text: 'text-orange-400',
      trophy: 'text-orange-400 drop-shadow-[0_0_12px_rgba(212,163,115,0.8)]',
    },
  };

  const colors = colorMap[color];
  const delay = position === 'left' ? '0.1s' : position === 'center' ? '0s' : '0.2s';

  return (
    <div
      className="flex flex-col items-center animate-fade-in"
      style={{ animationDelay: delay }}
    >
      <Trophy
        size={color === 'gold' ? 80 : 64}
        className={`${colors.trophy} mb-4 animate-trophy-shine`}
        strokeWidth={1.5}
      />

      <div className="bg-[#12161C] border border-[#1E2230] rounded-lg p-4 mb-4 backdrop-blur-sm w-48 text-center">
        <div className={`text-2xl font-bold mb-1 ${colors.text}`}>#{player.rank}</div>
        <div className="text-lg text-[#E5E5E5] font-medium mb-1">{player.name}</div>
        <div className="text-sm text-[#9AA0A6] mb-2">{player.title}</div>
        <div className="text-xl font-bold text-[#4D96FF]">{player.xp.toLocaleString()} XP</div>
      </div>

      <div
        className={`w-40 bg-gradient-to-b ${colors.gradient} ${colors.glow} rounded-t-lg relative`}
        style={{ height }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-t-lg"></div>
      </div>
    </div>
  );
}
