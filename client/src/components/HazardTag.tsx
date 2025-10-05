import { AlertTriangle, Flame, Droplet, Skull, Bug } from "lucide-react";

interface HazardTagProps {
  type: 'medical' | 'chemical' | 'blocking' | 'fire' | 'pests';
}

const hazardConfig = {
  medical: { label: 'Medical Waste', icon: AlertTriangle, color: 'text-red-400 bg-red-500/10 border-red-500/30' },
  chemical: { label: 'Chemical/Toxic', icon: Skull, color: 'text-purple-400 bg-purple-500/10 border-purple-500/30' },
  blocking: { label: 'Blocking Drain', icon: Droplet, color: 'text-blue-400 bg-blue-500/10 border-blue-500/30' },
  fire: { label: 'Fire Hazard', icon: Flame, color: 'text-orange-400 bg-orange-500/10 border-orange-500/30' },
  pests: { label: 'Attracting Pests', icon: Bug, color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30' },
};

export default function HazardTag({ type }: HazardTagProps) {
  const config = hazardConfig[type];
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${config.color}`}>
      <Icon className="w-3 h-3" />
      {config.label}
    </span>
  );
}
