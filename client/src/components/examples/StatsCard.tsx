import { FileText, Clock, CheckCircle, Users } from "lucide-react";
import StatsCard from '../StatsCard';

export default function StatsCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-8">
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
  );
}
