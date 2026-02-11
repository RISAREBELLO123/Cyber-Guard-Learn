import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface TopicCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  onClick: () => void;
}

export function TopicCard({ title, description, icon: Icon, color, onClick }: TopicCardProps) {
  return (
    <Card 
      onClick={onClick}
      className={cn(
        "group relative overflow-hidden cursor-pointer border border-border/50 bg-card/40 hover:bg-card/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
      )}
    >
      {/* Gradient Background Effect */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
        style={{ background: `linear-gradient(135deg, ${color} 0%, transparent 100%)` }}
      />

      <div className="p-6 relative z-10">
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-300"
          style={{ backgroundColor: `${color}20`, color: color }}
        >
          <Icon className="w-6 h-6" />
        </div>
        
        <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>
        
        <div className="flex items-center text-xs font-semibold uppercase tracking-wider opacity-60 group-hover:opacity-100 transition-opacity">
          <span style={{ color: color }}>Start Learning</span>
          <ArrowRight className="w-3 h-3 ml-1 transition-transform group-hover:translate-x-1" style={{ color: color }} />
        </div>
      </div>
    </Card>
  );
}
