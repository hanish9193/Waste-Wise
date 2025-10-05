import { Navigation, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import PriorityBadge from "./PriorityBadge";
import HazardTag from "./HazardTag";

interface CrewTaskCardProps {
  id: string;
  location: string;
  priority: number;
  distance: string;
  eta: string;
  hazards: ('medical' | 'chemical' | 'blocking' | 'fire' | 'pests')[];
  imageUrl: string;
}

export default function CrewTaskCard({ 
  id, 
  location, 
  priority, 
  distance, 
  eta, 
  hazards,
  imageUrl 
}: CrewTaskCardProps) {
  const handleNavigate = () => {
    console.log('Navigate to:', location);
  };

  const handleComplete = () => {
    console.log('Mark complete:', id);
  };

  return (
    <div 
      className="p-5 rounded-3xl border border-primary/20"
      style={{
        background: 'linear-gradient(135deg, rgba(6, 78, 59, 0.4) 0%, rgba(16, 185, 129, 0.2) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.37), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      }}
      data-testid={`card-task-${id}`}
    >
      <div className="flex items-start gap-4">
        <img 
          src={imageUrl}
          alt="Task location"
          className="w-24 h-24 rounded-xl object-cover flex-shrink-0"
        />
        
        <div className="flex-1 min-w-0 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="text-emerald-100 font-semibold truncate">{location}</h3>
              <p className="text-sm text-emerald-200/60 mt-1">Task #{id}</p>
            </div>
            <PriorityBadge priority={priority} />
          </div>

          {hazards.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {hazards.map((hazard) => (
                <HazardTag key={hazard} type={hazard} />
              ))}
            </div>
          )}

          <div className="flex items-center gap-4 text-sm text-emerald-200/70">
            <span className="flex items-center gap-1">
              <Navigation className="w-4 h-4" />
              {distance}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              ETA {eta}
            </span>
          </div>

          <div className="flex gap-2">
            <Button 
              className="flex-1 rounded-xl"
              style={{
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.6) 0%, rgba(5, 150, 105, 0.6) 100%)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
              }}
              onClick={handleNavigate}
              data-testid={`button-navigate-${id}`}
            >
              <Navigation className="w-4 h-4 mr-2" />
              Navigate
            </Button>
            <Button 
              variant="outline"
              className="rounded-xl backdrop-blur-md"
              style={{
                background: 'rgba(16, 185, 129, 0.1)',
                borderColor: 'rgba(16, 185, 129, 0.3)',
              }}
              onClick={handleComplete}
              data-testid={`button-complete-${id}`}
            >
              <CheckCircle className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
