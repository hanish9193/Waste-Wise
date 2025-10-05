import { Trophy, TrendingUp } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface LeaderboardEntry {
  rank: number;
  name: string;
  points: number;
  reports: number;
  avatar?: string;
}

export default function Leaderboard() {
  //todo: remove mock functionality
  const leaders: LeaderboardEntry[] = [
    { rank: 1, name: "Priya Kumar", points: 1250, reports: 47 },
    { rank: 2, name: "Raj Patel", points: 980, reports: 38 },
    { rank: 3, name: "Aisha Khan", points: 875, reports: 35 },
    { rank: 4, name: "Vikram Singh", points: 720, reports: 29 },
    { rank: 5, name: "Maya Reddy", points: 650, reports: 26 },
  ];

  return (
    <div 
      className="p-6 rounded-3xl border border-primary/20"
      style={{
        background: 'linear-gradient(135deg, rgba(6, 78, 59, 0.4) 0%, rgba(16, 185, 129, 0.2) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.37), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div 
          className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(5, 150, 105, 0.3))',
            border: '1px solid rgba(16, 185, 129, 0.3)',
          }}
        >
          <Trophy className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 
            className="text-xl font-bold font-['Outfit']"
            style={{
              background: 'linear-gradient(135deg, #ecfdf5 0%, #10b981 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Top Contributors
          </h3>
          <p className="text-sm text-emerald-200/70">Monthly leaderboard</p>
        </div>
      </div>

      <div className="space-y-3">
        {leaders.map((leader) => (
          <div
            key={leader.rank}
            className="flex items-center gap-4 p-4 rounded-2xl transition-all hover:bg-primary/10"
            style={{
              background: leader.rank <= 3 ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
              border: `1px solid ${leader.rank <= 3 ? 'rgba(16, 185, 129, 0.2)' : 'transparent'}`,
            }}
            data-testid={`leaderboard-entry-${leader.rank}`}
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold text-sm">
              {leader.rank}
            </div>

            <Avatar className="w-10 h-10">
              <AvatarImage src={leader.avatar} />
              <AvatarFallback className="bg-primary/20 text-primary font-semibold">
                {leader.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <p className="font-semibold text-emerald-100 truncate">{leader.name}</p>
              <p className="text-xs text-emerald-200/60">{leader.reports} reports filed</p>
            </div>

            <div className="text-right">
              <p className="font-bold text-primary font-mono">{leader.points}</p>
              <p className="text-xs text-emerald-200/60 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                points
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
