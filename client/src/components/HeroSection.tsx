import { Camera, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <div className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.15) 0%, rgba(6, 78, 59, 0.05) 50%, transparent 100%)',
        }}
      />
      
      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.4), transparent)',
            filter: 'blur(40px)',
          }}
        />
        <div 
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(5, 150, 105, 0.4), transparent)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm mb-4">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-emerald-200">AI-Powered Waste Management</span>
        </div>

        <h1 
          className="text-5xl md:text-7xl font-bold font-['Outfit'] leading-tight"
          style={{
            background: 'linear-gradient(135deg, #ecfdf5 0%, #10b981 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Turn Reports into Action
        </h1>

        <p className="text-xl md:text-2xl text-emerald-200/80 max-w-2xl mx-auto">
          Report waste with geotagged photos. AI optimizes cleanup routes. 
          Communities stay clean. Simple, transparent, and effective.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Button 
            size="lg"
            className="rounded-2xl px-8 text-lg h-14"
            style={{
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.6) 0%, rgba(5, 150, 105, 0.6) 100%)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
            }}
            data-testid="button-report-waste"
          >
            <Camera className="w-5 h-5 mr-2" />
            Report Waste Now
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            className="rounded-2xl px-8 text-lg h-14 backdrop-blur-md"
            style={{
              background: 'rgba(16, 185, 129, 0.1)',
              borderColor: 'rgba(16, 185, 129, 0.3)',
            }}
            data-testid="button-view-map"
          >
            <MapPin className="w-5 h-5 mr-2" />
            View Live Map
          </Button>
        </div>

        {/* Stats Preview */}
        <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
          <div className="space-y-2">
            <p 
              className="text-4xl font-bold font-['Outfit']"
              style={{
                background: 'linear-gradient(135deg, #ecfdf5 0%, #10b981 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              5,234
            </p>
            <p className="text-sm text-emerald-200/60 uppercase tracking-wide">Reports Filed</p>
          </div>
          <div className="space-y-2">
            <p 
              className="text-4xl font-bold font-['Outfit']"
              style={{
                background: 'linear-gradient(135deg, #ecfdf5 0%, #10b981 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              94%
            </p>
            <p className="text-sm text-emerald-200/60 uppercase tracking-wide">Resolved</p>
          </div>
          <div className="space-y-2">
            <p 
              className="text-4xl font-bold font-['Outfit']"
              style={{
                background: 'linear-gradient(135deg, #ecfdf5 0%, #10b981 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              5.2hrs
            </p>
            <p className="text-sm text-emerald-200/60 uppercase tracking-wide">Avg Response</p>
          </div>
        </div>
      </div>
    </div>
  );
}
