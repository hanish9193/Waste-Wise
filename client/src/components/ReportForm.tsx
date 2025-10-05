import { useState } from "react";
import { Camera, MapPin, Upload, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";

export default function ReportForm() {
  const [pileSize, setPileSize] = useState([50]);
  const [hazards, setHazards] = useState({
    medical: false,
    chemical: false,
    blocking: false,
    fire: false,
    pests: false,
  });

  const handleHazardChange = (hazard: keyof typeof hazards) => {
    setHazards(prev => ({ ...prev, [hazard]: !prev[hazard] }));
    console.log(`Hazard ${hazard} toggled:`, !hazards[hazard]);
  };

  const handleSubmit = () => {
    console.log('Report submitted with:', { pileSize, hazards });
  };

  return (
    <div 
      className="max-w-2xl mx-auto p-8 rounded-3xl border border-primary/20"
      style={{
        background: 'linear-gradient(135deg, rgba(6, 78, 59, 0.4) 0%, rgba(16, 185, 129, 0.2) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.37), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      }}
    >
      <div className="space-y-6">
        <div>
          <h2 
            className="text-3xl font-bold font-['Outfit'] mb-2"
            style={{
              background: 'linear-gradient(135deg, #ecfdf5 0%, #10b981 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Report Waste
          </h2>
          <p className="text-emerald-200/70">
            Help keep our community clean by reporting waste issues
          </p>
        </div>

        {/* Photo Upload */}
        <div>
          <label className="block text-sm font-semibold text-emerald-300 mb-3 uppercase tracking-wide">
            Photo Evidence
          </label>
          <div 
            className="relative border-2 border-dashed border-primary/30 rounded-2xl p-12 text-center cursor-pointer transition-all hover:border-primary/50 hover:bg-primary/5"
            data-testid="input-photo-upload"
          >
            <Camera className="w-12 h-12 mx-auto mb-3 text-primary" />
            <p className="text-emerald-100 font-medium mb-1">Click to capture or upload photo</p>
            <p className="text-sm text-emerald-200/60">Privacy mode enabled • Faces & plates blurred</p>
            <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" />
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-semibold text-emerald-300 mb-3 uppercase tracking-wide">
            Location
          </label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
            <Input 
              placeholder="Auto-detected from GPS..."
              className="pl-12 rounded-xl backdrop-blur-md"
              style={{
                background: 'rgba(6, 78, 59, 0.3)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
              }}
              data-testid="input-location"
            />
          </div>
          <p className="text-xs text-emerald-200/60 mt-2 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            GPS accuracy: ±15 meters
          </p>
        </div>

        {/* Pile Size */}
        <div>
          <label className="block text-sm font-semibold text-emerald-300 mb-3 uppercase tracking-wide">
            Pile Size: {pileSize[0] < 25 ? 'Small' : pileSize[0] < 50 ? 'Medium' : pileSize[0] < 75 ? 'Large' : 'Massive'}
          </label>
          <Slider 
            value={pileSize} 
            onValueChange={setPileSize}
            max={100}
            step={1}
            className="py-4"
            data-testid="slider-pile-size"
          />
        </div>

        {/* Hazards */}
        <div>
          <label className="block text-sm font-semibold text-emerald-300 mb-3 uppercase tracking-wide">
            <AlertTriangle className="w-4 h-4 inline mr-1" />
            Hazards Detected
          </label>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries({
              medical: 'Medical Waste',
              chemical: 'Chemical/Toxic',
              blocking: 'Blocking Drainage',
              fire: 'Fire Hazard',
              pests: 'Attracting Pests',
            }).map(([key, label]) => (
              <div 
                key={key}
                className="flex items-center space-x-3 p-3 rounded-xl backdrop-blur-sm"
                style={{
                  background: hazards[key as keyof typeof hazards] 
                    ? 'rgba(16, 185, 129, 0.2)' 
                    : 'rgba(6, 78, 59, 0.2)',
                  border: `1px solid ${hazards[key as keyof typeof hazards] ? 'rgba(16, 185, 129, 0.4)' : 'rgba(16, 185, 129, 0.1)'}`,
                }}
              >
                <Checkbox 
                  id={key}
                  checked={hazards[key as keyof typeof hazards]}
                  onCheckedChange={() => handleHazardChange(key as keyof typeof hazards)}
                  data-testid={`checkbox-hazard-${key}`}
                />
                <label htmlFor={key} className="text-sm text-emerald-100 cursor-pointer flex-1">
                  {label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-emerald-300 mb-3 uppercase tracking-wide">
            Additional Details (Optional)
          </label>
          <Textarea 
            placeholder="Describe the waste situation..."
            className="rounded-xl backdrop-blur-md min-h-[100px]"
            style={{
              background: 'rgba(6, 78, 59, 0.3)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
            }}
            maxLength={200}
            data-testid="input-description"
          />
        </div>

        {/* Submit */}
        <Button 
          className="w-full rounded-2xl h-12 text-base font-semibold"
          style={{
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.6) 0%, rgba(5, 150, 105, 0.6) 100%)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
          }}
          onClick={handleSubmit}
          data-testid="button-submit-report"
        >
          <Upload className="w-5 h-5 mr-2" />
          Submit Report
        </Button>
      </div>
    </div>
  );
}
