import { motion } from "framer-motion";
import { Champion } from "@/lib/tft-data";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface ChampionCardProps {
  champion: Champion;
  isSelected: boolean;
  onToggle: (id: string) => void;
}

export function ChampionCard({ champion, isSelected, onToggle }: ChampionCardProps) {
  return (
    <motion.div
      layout
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onToggle(champion.id)}
      className={cn(
        "relative cursor-pointer flex flex-col items-center justify-center p-2 rounded-lg border-2 bg-card/60 backdrop-blur-sm transition-colors duration-200",
        isSelected 
          ? "bg-primary/20 border-primary shadow-[0_0_15px_rgba(124,58,237,0.5)]" 
          : "hover:bg-accent/10 border-white/10 hover:border-white/20"
      )}
    >
      {isSelected && (
        <div className="absolute top-1 right-1 bg-primary text-primary-foreground rounded-full p-0.5 z-10">
          <Check className="w-3 h-3" />
        </div>
      )}
      
      {/* Fallback Icon / Placeholder */}
      <div className={cn(
        "w-12 h-12 mb-2 rounded bg-gradient-to-br from-white/10 to-white/5 border border-white/5 flex items-center justify-center text-xs font-bold text-muted-foreground",
      )}>
        {champion.name.substring(0, 2).toUpperCase()}
      </div>

      <div className="text-center">
        <div className="text-xs font-bold leading-tight truncate w-full px-1 text-foreground/90">
          {champion.name}
        </div>
      </div>
    </motion.div>
  );
}
