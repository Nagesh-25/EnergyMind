import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Appliance } from "@/lib/mockData";
import { LucideIcon, Zap } from "lucide-react";

interface ApplianceTableProps {
    data: Appliance[];
    onToggle: (id: string, currentState: string) => void;
    onSelect: (appliance: Appliance) => void;
    icons: Record<string, any>;
}

export function ApplianceTable({ data, onToggle, onSelect, icons }: ApplianceTableProps) {
    return (
        <div className="rounded-xl border border-white/10 overflow-hidden glass-card hidden md:block">
            <Table>
                <TableHeader className="bg-white/5">
                    <TableRow className="hover:bg-white/5 border-white/10">
                        <TableHead className="w-[50px]">Icon</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Room</TableHead>
                        <TableHead>State</TableHead>
                        <TableHead className="text-right">Power</TableHead>
                        <TableHead className="text-right">Today's kWh</TableHead>
                        <TableHead className="w-[80px]">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((item) => {
                        // Find icon based on name (simple mock logic)
                        let Icon = icons["Zap"];
                        if (item.name.toLowerCase().includes("washing")) Icon = icons["WashingMachine"];
                        if (item.name.toLowerCase().includes("light")) Icon = icons["Lightbulb"];
                        if (item.name.toLowerCase().includes("fridge")) Icon = icons["Snowflake"];
                        if (item.name.toLowerCase().includes("heater")) Icon = icons["Flame"];

                        return (
                            <TableRow
                                key={item.id}
                                className="cursor-pointer hover:bg-white/5 border-white/10 transition-colors"
                                onClick={() => onSelect(item)}
                            >
                                <TableCell>
                                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                        <Icon className="h-5 w-5 text-primary" />
                                    </div>
                                </TableCell>
                                <TableCell className="font-medium">{item.name}</TableCell>
                                <TableCell className="text-muted-foreground">{item.room}</TableCell>
                                <TableCell>
                                    <Badge variant={item.state === "ON" ? "default" : "secondary"} className={item.state === "ON" ? "bg-green-500 hover:bg-green-600" : ""}>
                                        {item.state}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right font-mono">{item.power} W</TableCell>
                                <TableCell className="text-right font-mono">{item.today_kwh}</TableCell>
                                <TableCell>
                                    <div onClick={(e) => e.stopPropagation()}>
                                        <Switch
                                            checked={item.state === "ON"}
                                            onCheckedChange={() => onToggle(item.id, item.state)}
                                        />
                                    </div>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
}
