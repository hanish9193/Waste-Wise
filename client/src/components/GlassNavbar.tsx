import { MapPin, Map, BarChart3, User, Menu, Recycle } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function GlassNavbar() {
  const [location] = useLocation();

  const navLinks = [
    { path: "/", label: "Report", icon: MapPin },
    { path: "/map", label: "Map", icon: Map },
    { path: "/stats", label: "Stats", icon: BarChart3 },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:block fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl">
        <div 
          className="px-6 py-3 rounded-3xl border border-primary/20"
          style={{
            background: 'linear-gradient(135deg, rgba(6, 78, 59, 0.6) 0%, rgba(16, 185, 129, 0.3) 100%)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.37), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
          }}
        >
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group" data-testid="link-home">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  boxShadow: '0 4px 12px rgba(16, 185, 129, 0.4)',
                }}
              >
                <Recycle className="w-6 h-6 text-white" />
              </div>
              <span 
                className="text-xl font-bold font-['Outfit']"
                style={{
                  background: 'linear-gradient(135deg, #ecfdf5 0%, #10b981 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                WasteWise
              </span>
            </Link>

            <div className="flex items-center gap-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location === link.path;
                return (
                  <Link key={link.path} href={link.path} data-testid={`link-${link.label.toLowerCase()}`}>
                    <button
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-primary/20 text-primary border border-primary/30'
                          : 'text-emerald-200 hover:bg-primary/10'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{link.label}</span>
                    </button>
                  </Link>
                );
              })}
            </div>

            <Button size="icon" variant="ghost" className="rounded-xl" data-testid="button-user-menu">
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)]">
        <div 
          className="px-4 py-3 rounded-3xl border border-primary/20"
          style={{
            background: 'linear-gradient(135deg, rgba(6, 78, 59, 0.6) 0%, rgba(16, 185, 129, 0.3) 100%)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.37), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
          }}
        >
          <div className="flex items-center justify-around">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location === link.path;
              return (
                <Link key={link.path} href={link.path} data-testid={`link-mobile-${link.label.toLowerCase()}`}>
                  <button
                    className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'bg-primary/20 text-primary'
                        : 'text-emerald-200'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs">{link.label}</span>
                  </button>
                </Link>
              );
            })}
            <Button size="icon" variant="ghost" className="rounded-xl" data-testid="button-mobile-menu">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </nav>
    </>
  );
}
