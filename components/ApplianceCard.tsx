import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Appliance } from "@/lib/mockData";
import { LucideIcon } from "lucide-react";

interface ApplianceCardProps {
    item: Appliance;
    onToggle: (id: string, currentState: string) => void;
    onSelect: (appliance: Appliance) => void;
    icon: LucideIcon;
}

export function ApplianceCard({ item, onToggle, onSelect, icon: Icon }: ApplianceCardProps) {
    return (
        <Card
            className="glass-card mb-4 active:scale-98 transition-transform cursor-pointer"
            onClick={() => onSelect(item)}
        >
            <CardContent className="p-4 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.room} • {item.today_kwh} kWh</p>
                </div>
                <div className="flex flex-col items-end gap-2" onClick={(e) => e.stopPropagation()}>
                    <Switch
                        checked={item.state === "ON"}
                        onCheckedChange={() => onToggle(item.id, item.state)}
                    />
                    <span className="text-xs font-mono text-muted-foreground">{item.power} W</span>
                </div>
            </CardContent>
        </Card>
    );
}
