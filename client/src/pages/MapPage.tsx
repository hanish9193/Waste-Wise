import MapPreview from "@/components/MapPreview";
import { Button } from "@/components/ui/button";
import { Filter, Download } from "lucide-react";

export default function MapPage() {
  return (
    <div className="min-h-screen pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-6 pt-24 md:pt-28">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 
              className="text-4xl font-bold font-['Outfit'] mb-2"
              style={{
                background: 'linear-gradient(135deg, #ecfdf5 0%, #10b981 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Live Waste Map
            </h1>
            <p className="text-emerald-200/70">Real-time visualization of reported waste locations</p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="rounded-xl backdrop-blur-md"
              style={{
                background: 'rgba(16, 185, 129, 0.1)',
                borderColor: 'rgba(16, 185, 129, 0.3)',
              }}
              data-testid="button-filter"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button
              className="rounded-xl"
              style={{
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.6) 0%, rgba(5, 150, 105, 0.6) 100%)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
              }}
              data-testid="button-export"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        <MapPreview />
      </div>
    </div>
  );
}
