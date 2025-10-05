import HeroSection from "@/components/HeroSection";
import ReportCard from "@/components/ReportCard";
import StatsCard from "@/components/StatsCard";
import { FileText, Clock, CheckCircle, Users } from "lucide-react";

export default function Home() {
  //todo: remove mock functionality
  const recentReports = [
    {
      id: "R-001",
      imageUrl: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=300&fit=crop",
      location: "Gandhi Street, Tambaram",
      priority: 85,
      timeAgo: "2h ago",
      hazards: ['medical' as const, 'blocking' as const],
      description: "Large pile of medical waste near residential area. Urgent attention needed.",
      status: 'pending' as const,
    },
    {
      id: "R-002",
      imageUrl: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=400&h=300&fit=crop",
      location: "Anna Nagar Main Road",
      priority: 65,
      timeAgo: "5h ago",
      hazards: ['pests' as const],
      description: "Overflowing garbage bins attracting rodents and insects.",
      status: 'assigned' as const,
    },
    {
      id: "R-003",
      imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=300&fit=crop",
      location: "T Nagar Market Area",
      priority: 40,
      timeAgo: "1d ago",
      hazards: ['fire' as const],
      description: "Plastic waste accumulation with potential fire risk.",
      status: 'pending' as const,
    },
  ];

  return (
    <div className="min-h-screen pb-24 md:pb-8">
      <div className="pt-24 md:pt-28">
        <HeroSection />
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Reports Today"
            value="47"
            change={12}
            icon={FileText}
            subtitle="+12 from yesterday"
          />
          <StatsCard
            title="Avg Response Time"
            value="5.2 hrs"
            change={-8}
            icon={Clock}
            subtitle="↓ 0.8 hrs"
          />
          <StatsCard
            title="Completion Rate"
            value="94%"
            change={3}
            icon={CheckCircle}
            subtitle="↑ 3%"
          />
          <StatsCard
            title="Active Crews"
            value="8/12"
            icon={Users}
            subtitle="On duty now"
          />
        </div>
      </div>

      {/* Recent Reports */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h2 
          className="text-3xl font-bold font-['Outfit'] mb-8"
          style={{
            background: 'linear-gradient(135deg, #ecfdf5 0%, #10b981 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Recent Reports
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentReports.map((report) => (
            <ReportCard key={report.id} {...report} />
          ))}
        </div>
      </div>
    </div>
  );
}
