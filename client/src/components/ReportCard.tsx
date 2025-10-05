import { MapPin, Clock, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import PriorityBadge from "./PriorityBadge";
import HazardTag from "./HazardTag";

interface ReportCardProps {
  id: string;
  imageUrl: string;
  location: string;
  priority: number;
  timeAgo: string;
  hazards: ('medical' | 'chemical' | 'blocking' | 'fire' | 'pests')[];
  description: string;
  status: 'pending' | 'assigned' | 'completed';
}

export default function ReportCard({ 
  id, 
  imageUrl, 
  location, 
  priority, 
  timeAgo, 
  hazards, 
  description,
  status 
}: ReportCardProps) {
  return (
    <div 
      className="p-5 rounded-3xl border border-primary/20 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
      style={{
        background: 'linear-gradient(135deg, rgba(6, 78, 59, 0.4) 0%, rgba(16, 185, 129, 0.2) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.37), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      }}
      data-testid={`card-report-${id}`}
    >
      <div className="flex items-center justify-between mb-4">
        <PriorityBadge priority={priority} />
        <span className="text-sm text-emerald-200/70 flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {timeAgo}
        </span>
      </div>

      <div className="relative mb-4 rounded-xl overflow-hidden group">
        <img 
          src={imageUrl} 
          alt="Waste pile" 
          className="w-full h-48 object-cover"
        />
        <div 
          className="absolute top-3 right-3 px-2.5 py-1.5 rounded-lg backdrop-blur-md flex items-center gap-1.5 text-xs font-medium"
          style={{
            background: 'rgba(6, 78, 59, 0.8)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
          }}
        >
          <Lock className="w-3 h-3 text-emerald-400" />
          <span className="text-emerald-100">Privacy Protected</span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-start gap-2 text-emerald-100">
          <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
          <span className="text-sm">{location}</span>
        </div>

        {hazards.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {hazards.map((hazard) => (
              <HazardTag key={hazard} type={hazard} />
            ))}
          </div>
        )}

        <p className="text-sm text-emerald-200/80 line-clamp-2">
          {description}
        </p>

        <div className="flex items-center gap-3 pt-2">
          <div 
            className="flex-1 h-2 rounded-full overflow-hidden"
            style={{
              background: 'rgba(6, 78, 59, 0.4)',
            }}
          >
            <div 
              className="h-full rounded-full"
              style={{
                width: `${priority}%`,
                background: priority >= 80 
                  ? 'linear-gradient(90deg, #ef4444, #dc2626)'
                  : priority >= 50
                  ? 'linear-gradient(90deg, #f59e0b, #d97706)'
                  : 'linear-gradient(90deg, #10b981, #059669)',
              }}
            />
          </div>
          <span className="text-xs font-mono text-emerald-300 font-semibold">{priority}/100</span>
        </div>

        <Button 
          className="w-full rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.6) 0%, rgba(5, 150, 105, 0.6) 100%)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
          }}
          data-testid={`button-view-details-${id}`}
        >
          View Details
        </Button>
      </div>
    </div>
  );
}
