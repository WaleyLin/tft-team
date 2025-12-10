import { useState, useMemo } from "react";
import { CHAMPIONS, COMPS, Champion, Comp, TIER_COLORS } from "@/lib/tft-data";
import { ChampionCard } from "./champion-card";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Trophy, Users, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function TeamBuilder() {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");

  const toggleChampion = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const clearSelection = () => setSelectedIds(new Set());

  // Filter champions based on search
  const filteredChampions = useMemo(() => {
    if (!searchQuery) return CHAMPIONS;
    return CHAMPIONS.filter(c => 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      c.traits.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery]);

  // Calculate matching comps
  const recommendedComps = useMemo(() => {
    if (selectedIds.size === 0) return [];

    return COMPS.map(comp => {
      // Calculate total potential value of the comp
      const totalPotentialValue = comp.champions.reduce((sum, c) => sum + c.value, 0);
      
      // Calculate the value of champions we currently have selected for this comp
      const currentValue = comp.champions.reduce((sum, c) => {
        if (selectedIds.has(c.id)) {
          return sum + c.value;
        }
        return sum;
      }, 0);

      // Score is percentage of value obtained
      const score = totalPotentialValue > 0 ? currentValue / totalPotentialValue : 0;
      
      // Count how many units match (for display purposes)
      const matchCount = comp.champions.filter(c => selectedIds.has(c.id)).length;
      
      return { ...comp, matchCount, score, currentValue };
    })
    .filter(comp => comp.score > 0) // Only show if at least some value match
    .sort((a, b) => {
        // Sort by currentValue (points) (desc), then by Tier (S > A > B)
        if (Math.abs(b.currentValue - a.currentValue) > 0.01) return b.currentValue - a.currentValue;
        const tiers = { 'S': 3, 'A': 2, 'B': 1 };
        return tiers[b.tier] - tiers[a.tier];
    })
    .slice(0, 5); // Top 5
  }, [selectedIds]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-100px)]">
      
      {/* Left Panel: Champion Selector */}
      <div className="lg:col-span-7 flex flex-col gap-4 h-full">
        <div className="flex items-center gap-2 bg-card/50 p-2 rounded-lg border border-border/50 backdrop-blur-sm">
          <Search className="w-4 h-4 text-muted-foreground ml-2" />
          <Input 
            placeholder="Search champion or trait..." 
            className="border-none bg-transparent focus-visible:ring-0"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {selectedIds.size > 0 && (
            <Badge 
              variant="destructive" 
              className="cursor-pointer hover:bg-destructive/80 mr-2"
              onClick={clearSelection}
            >
              Clear ({selectedIds.size}) <X className="w-3 h-3 ml-1" />
            </Badge>
          )}
        </div>

        <ScrollArea className="flex-1 rounded-lg border border-border/40 bg-card/30 p-4">
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3">
            <AnimatePresence>
              {filteredChampions.map((champ) => (
                <ChampionCard 
                  key={champ.id} 
                  champion={champ} 
                  isSelected={selectedIds.has(champ.id)} 
                  onToggle={toggleChampion} 
                />
              ))}
            </AnimatePresence>
          </div>
          {filteredChampions.length === 0 && (
            <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
              <Users className="w-8 h-8 mb-2 opacity-50" />
              <p>No champions found</p>
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Right Panel: Recommendations */}
      <div className="lg:col-span-5 flex flex-col h-full gap-4">
        <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-display font-bold uppercase tracking-wider text-primary">Recommended Comps</h2>
        </div>

        <ScrollArea className="flex-1 pr-4">
            <div className="space-y-4">
                {selectedIds.size === 0 ? (
                    <Card className="bg-card/40 border-dashed border-border/60">
                        <CardContent className="flex flex-col items-center justify-center h-64 text-center p-6">
                            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                                <Users className="w-8 h-8 text-primary/60" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Select Your Units</h3>
                            <p className="text-sm text-muted-foreground max-w-xs">
                                Click on the champions you currently have or plan to play to see the best team compositions.
                            </p>
                        </CardContent>
                    </Card>
                ) : recommendedComps.length === 0 ? (
                    <Card className="bg-card/40 border-destructive/30">
                        <CardContent className="flex flex-col items-center justify-center h-64 text-center p-6">
                            <AlertCircle className="w-10 h-10 text-destructive/60 mb-4" />
                            <h3 className="text-lg font-bold mb-2">No Matching Comps</h3>
                            <p className="text-sm text-muted-foreground">
                                Try selecting different champions or clear your selection to start over.
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    recommendedComps.map((comp) => (
                        <motion.div
                            key={comp.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Card className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-sm hover:border-primary/50 transition-colors">
                                <div className="absolute top-0 right-0 p-3">
                                    <Badge className={cn("font-bold text-xs px-2 py-0.5", TIER_COLORS[comp.tier])}>
                                        {comp.tier} Tier
                                    </Badge>
                                </div>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-lg font-display tracking-wide">{comp.name}</CardTitle>
                                    <CardDescription className="text-xs flex items-center gap-2">
                                        <span className={cn(
                                            "font-medium",
                                            comp.difficulty === 'Easy' ? "text-green-400" :
                                            comp.difficulty === 'Medium' ? "text-amber-400" : "text-red-400"
                                        )}>
                                            {comp.difficulty}
                                        </span>
                                        <span className="text-muted-foreground">•</span>
                                        <span className="text-primary/80 font-mono font-bold">
                                            {comp.currentValue} Points
                                        </span>
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                                        {comp.description}
                                    </p>
                                    
                                    <div className="space-y-2">
                                        <div className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Core Units</div>
                                        <div className="flex flex-wrap gap-2">
                                            {comp.champions.map(compChamp => {
                                                const champ = CHAMPIONS.find(c => c.id === compChamp.id);
                                                if (!champ) return null;
                                                const isOwned = selectedIds.has(compChamp.id);
                                                return (
                                                    <div 
                                                        key={compChamp.id}
                                                        className={cn(
                                                            "text-xs px-2 py-1 rounded border transition-colors relative group",
                                                            isOwned 
                                                                ? "bg-primary/20 border-primary text-primary-foreground font-bold shadow-[0_0_8px_rgba(124,58,237,0.3)]" 
                                                                : "bg-background/50 border-border text-muted-foreground opacity-70"
                                                        )}
                                                    >
                                                        {champ.name}
                                                        <span className="hidden group-hover:block absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-50">
                                                          Value: {compChamp.value}
                                                        </span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))
                )}
            </div>
        </ScrollArea>
      </div>
    </div>
  );
}
