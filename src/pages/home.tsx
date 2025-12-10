import { TeamBuilder } from "@/components/team-builder";
import generatedImage from '@assets/generated_images/dark_sci-fi_hexagon_pattern_background_for_gaming_interface.png';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans selection:bg-primary/30">
      {/* Background with overlay */}
      <div 
        className="fixed inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url(${generatedImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-background/80 via-background/90 to-background pointer-events-none" />

      {/* Main Content */}
      <main className="relative z-10 container mx-auto p-4 lg:p-6 h-screen flex flex-col">
        {/* Header */}
        <header className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-400 to-secondary animate-gradient-x">
              TFT OPTIMIZER
            </h1>
            <p className="text-muted-foreground mt-1 text-sm md:text-base max-w-md">
              Select your champions. Dominate the convergence.
            </p>
          </div>
          <div className="text-right hidden md:block">
            <div className="text-xs text-muted-foreground font-mono">PATCH 14.23</div>
            <div className="text-xs text-primary font-bold uppercase tracking-widest">LIVE</div>
          </div>
        </header>

        {/* Builder Interface */}
        <TeamBuilder />
      </main>
    </div>
  );
}
