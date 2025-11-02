import { Player } from '../types';
import { LeaderboardRow } from './LeaderboardRow';

interface LeaderboardProps {
  players: Player[];
}

export function Leaderboard({ players }: LeaderboardProps) {
  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <div className="max-h-[600px] overflow-y-auto custom-scrollbar">
        {players.map((player, index) => (
          <LeaderboardRow key={player.id} player={player} index={index} />
        ))}
      </div>
    </div>
  );
}
