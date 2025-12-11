import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface QuickControlTileProps {
    id: string;
    name: string;
    state: "ON" | "OFF";
    power: number;
    icon: LucideIcon;
    onToggle: (id: string) => void;
    className?: string;
}

export function QuickControlTile({ id, name, state, power, icon: Icon, onToggle, className }: QuickControlTileProps) {
    const isOn = state === "ON";

    return (
        <div className={cn("flex flex-col items-center gap-2", className)}>
            <Button
                variant="outline"
                className={cn(
                    "h-20 w-20 rounded-full border-2 transition-all duration-300 relative group overflow-hidden",
                    isOn
                        ? "border-primary bg-primary/10 hover:bg-primary/20 shadow-[0_0_20px_rgba(var(--primary),0.3)]"
                        : "border-muted hover:border-muted-foreground/50 bg-card/50",
                )}
                onClick={() => onToggle(id)}
            >
                <div className={cn(
                    "absolute inset-0 bg-primary/20 blur-md transition-opacity duration-300",
                    isOn ? "opacity-100" : "opacity-0"
                )} />
                <Icon className={cn("h-8 w-8 relative z-10 transition-transform duration-300 group-hover:scale-110", isOn ? "text-primary" : "text-muted-foreground")} />
            </Button>
            <div className="text-center">
                <p className="text-sm font-medium leading-none mb-1">{name}</p>
                <p className={cn("text-xs transition-colors", isOn ? "text-primary font-bold" : "text-muted-foreground")}>
                    {isOn ? `${power}W` : "OFF"}
                </p>
            </div>
        </div>
    );
}
