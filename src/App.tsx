import { Podium } from './components/Podium';
import { Leaderboard } from './components/Leaderboard';
import { BackgroundParticles } from './components/BackgroundParticles';
import { mockPlayers } from './data/mockPlayers';

function App() {
  const topThree = mockPlayers.slice(0, 3);
  const remaining = mockPlayers.slice(3);

  return (
    <div className="min-h-screen bg-[#0B0E13] text-[#E5E5E5] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-[#0B0E13] to-[#0B0E13] opacity-60"></div>

      <BackgroundParticles />

      <div className="relative z-10 py-12 px-4">
        <header className="text-center mb-16 animate-fade-in">
          <h1 className="text-6xl font-bold mb-4 tracking-tight" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Study Jams '25 Leaderboard
          </h1>
          <p className="text-xl text-[#9AA0A6]" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Rise through the ranks. Earn glory in the cloud.
          </p>
        </header>

        <Podium players={topThree} />

        <Leaderboard players={remaining} />

        <footer className="text-center mt-16 pb-8 animate-fade-in" style={{ animationDelay: '1s' }}>
          <p className="text-sm text-[#9AA0A6]">
            Powered by Google Cloud, facilitated by GDG RCET
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
