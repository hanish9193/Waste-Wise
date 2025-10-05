import { MapPin, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import PriorityBadge from "./PriorityBadge";

export default function MapPreview() {
  const markers = [
    { id: 1, lat: 13.0827, lng: 80.2707, priority: 85, label: "Gandhi Street" },
    { id: 2, lat: 13.0569, lng: 80.2425, priority: 65, label: "Anna Nagar" },
    { id: 3, lat: 13.0418, lng: 80.2341, priority: 40, label: "T Nagar" },
    { id: 4, lat: 13.0673, lng: 80.2379, priority: 90, label: "Tambaram East" },
  ];

  return (
    <div 
      className="relative w-full h-[500px] rounded-3xl border border-primary/20 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(6, 78, 59, 0.4) 0%, rgba(16, 185, 129, 0.2) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.37), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      }}
    >
      {/* Map Background - Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/50 to-emerald-900/30">
        {/* Grid overlay to simulate map */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(16, 185, 129, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.5) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
        
        {/* Markers */}
        {markers.map((marker) => (
          <div
            key={marker.id}
            className="absolute group cursor-pointer"
            style={{
              left: `${20 + (marker.id * 18)}%`,
              top: `${30 + (marker.id * 12)}%`,
            }}
            data-testid={`marker-${marker.id}`}
          >
            <div className="relative">
              <MapPin 
                className={`w-10 h-10 drop-shadow-lg transition-transform group-hover:scale-110 ${
                  marker.priority >= 80 ? 'text-red-500' :
                  marker.priority >= 50 ? 'text-amber-500' :
                  marker.priority >= 30 ? 'text-yellow-500' : 'text-emerald-500'
                }`}
                fill="currentColor"
              />
              
              {/* Info popup on hover */}
              <div 
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none px-3 py-2 rounded-xl whitespace-nowrap"
                style={{
                  background: 'linear-gradient(135deg, rgba(6, 78, 59, 0.95) 0%, rgba(16, 185, 129, 0.9) 100%)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                }}
              >
                <p className="text-sm font-semibold text-emerald-100 mb-1">{marker.label}</p>
                <PriorityBadge priority={marker.priority} showScore />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 space-y-2">
        <Button
          size="icon"
          className="rounded-xl backdrop-blur-md"
          style={{
            background: 'rgba(6, 78, 59, 0.8)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
          }}
          data-testid="button-map-layers"
        >
          <Layers className="w-5 h-5" />
        </Button>
      </div>

      {/* Legend */}
      <div 
        className="absolute bottom-4 left-4 p-4 rounded-2xl"
        style={{
          background: 'rgba(6, 78, 59, 0.8)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
        }}
      >
        <p className="text-xs font-semibold text-emerald-300 mb-2 uppercase tracking-wide">Priority Levels</p>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-emerald-100">
            <MapPin className="w-4 h-4 text-red-500" fill="currentColor" />
            <span>Critical (80+)</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-100">
            <MapPin className="w-4 h-4 text-amber-500" fill="currentColor" />
            <span>High (50-80)</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-100">
            <MapPin className="w-4 h-4 text-yellow-500" fill="currentColor" />
            <span>Medium (30-50)</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-100">
            <MapPin className="w-4 h-4 text-emerald-500" fill="currentColor" />
            <span>Completed</span>
          </div>
        </div>
      </div>
    </div>
  );
}
