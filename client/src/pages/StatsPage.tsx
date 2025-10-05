import StatsCard from "@/components/StatsCard";
import Leaderboard from "@/components/Leaderboard";
import { FileText, Clock, CheckCircle, Users, TrendingUp, AlertTriangle } from "lucide-react";

export default function StatsPage() {
  return (
    <div className="min-h-screen pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-6 pt-24 md:pt-28">
        <div className="mb-8">
          <h1 
            className="text-4xl font-bold font-['Outfit'] mb-2"
            style={{
              background: 'linear-gradient(135deg, #ecfdf5 0%, #10b981 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Analytics Dashboard
          </h1>
          <p className="text-emerald-200/70">Track performance and community impact</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Reports"
            value="5,234"
            change={15}
            icon={FileText}
            subtitle="All time"
          />
          <StatsCard
            title="Avg Response"
            value="5.2 hrs"
            change={-12}
            icon={Clock}
            subtitle="This month"
          />
          <StatsCard
            title="Completion Rate"
            value="94%"
            change={3}
            icon={CheckCircle}
            subtitle="Last 30 days"
          />
          <StatsCard
            title="Active Crews"
            value="8/12"
            icon={Users}
            subtitle="On duty now"
          />
        </div>

        {/* Hazard Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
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
                <AlertTriangle className="w-6 h-6 text-primary" />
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
                  Hazard Distribution
                </h3>
                <p className="text-sm text-emerald-200/70">Last 30 days</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { label: 'Medical Waste', value: 28, color: 'bg-red-500' },
                { label: 'Blocking Drainage', value: 22, color: 'bg-blue-500' },
                { label: 'Attracting Pests', value: 35, color: 'bg-yellow-500' },
                { label: 'Fire Hazard', value: 10, color: 'bg-orange-500' },
                { label: 'Chemical/Toxic', value: 5, color: 'bg-purple-500' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-emerald-100">{item.label}</span>
                    <span className="text-sm font-semibold text-primary">{item.value}%</span>
                  </div>
                  <div 
                    className="h-2 rounded-full overflow-hidden"
                    style={{ background: 'rgba(6, 78, 59, 0.4)' }}
                  >
                    <div 
                      className={`h-full ${item.color}`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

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
                <TrendingUp className="w-6 h-6 text-primary" />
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
                  Reports Over Time
                </h3>
                <p className="text-sm text-emerald-200/70">Weekly trend</p>
              </div>
            </div>

            <div className="h-64 flex items-end justify-between gap-2">
              {[45, 52, 48, 65, 58, 71, 47].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div 
                    className="w-full rounded-t-lg transition-all hover:opacity-80"
                    style={{
                      height: `${height}%`,
                      background: 'linear-gradient(to top, rgba(16, 185, 129, 0.6), rgba(5, 150, 105, 0.8))',
                    }}
                  />
                  <span className="text-xs text-emerald-200/60">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <Leaderboard />
      </div>
    </div>
  );
}
