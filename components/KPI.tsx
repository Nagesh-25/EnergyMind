import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
    title: string;
    value: string | number;
    unit?: string;
    icon?: LucideIcon;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    className?: string;
    delay?: number;
}

export function KPICard({ title, value, unit, icon: Icon, trend, className, delay = 0 }: KPICardProps) {
    return (
        <Card className={cn(
            "glass-card overflow-hidden relative group animate-in fade-in slide-in-from-bottom-4 fill-mode-backwards",
            className
        )}
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                {Icon && <Icon className="h-16 w-16" />}
            </div>
            <CardContent className="p-6 flex flex-col gap-2 relative z-10">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">{title}</span>
                    {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
                </div>
                <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-3xl font-bold tracking-tight">{value}</span>
                    {unit && <span className="text-sm font-medium text-muted-foreground">{unit}</span>}
                </div>
                {trend && (
                    <div className={cn("text-xs font-medium flex items-center mt-1", trend.isPositive ? "text-green-500" : "text-red-500")}>
                        {trend.isPositive ? "+" : ""}{trend.value}%
                        <span className="text-muted-foreground ml-1">from yesterday</span>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
