"use client";

import { useMockAPI } from "@/hooks/useMockAPI";
import { MOCK_DATA, Appliance } from "@/lib/mockData";
import { ApplianceTable } from "@/components/ApplianceTable";
import { ApplianceCard } from "@/components/ApplianceCard";
import { ApplianceDrawer } from "@/app/appliances/ApplianceDrawer";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { WashingMachine, Lightbulb, Snowflake, Flame, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const ICONS = {
    WashingMachine,
    Lightbulb,
    Snowflake,
    Flame,
    Zap
};

export default function AppliancesPage() {
    const { data: initialData, isLoading } = useMockAPI("appliances", MOCK_DATA.appliances);
    const [appliances, setAppliances] = useState<Appliance[]>([]);
    const [selectedAppliance, setSelectedAppliance] = useState<Appliance | null>(null);
    const [drawerOpen, setDrawerOpen] = useState(false);

    useEffect(() => {
        if (initialData) {
            setAppliances(initialData);
        }
    }, [initialData]);

    const handleToggle = (id: string, currentState: string) => {
        setAppliances(prev => prev.map(item => {
            if (item.id === id) {
                const newState = currentState === "ON" ? "OFF" : "ON";
                toast.info(`${item.name} turned ${newState}`, {
                    icon: newState === "ON" ? <Zap className="h-4 w-4 text-yellow-500" /> : <Zap className="h-4 w-4 text-muted-foreground" />
                });
                return {
                    ...item,
                    state: newState,
                    power: newState === "ON" ? 100 + Math.floor(Math.random() * 100) : 0 // Mock power change
                };
            }
            return item;
        }));
    };

    const handleSelect = (appliance: Appliance) => {
        setSelectedAppliance(appliance);
        setDrawerOpen(true);
    };

    // Helper to get icon
    const getIcon = (name: string) => {
        if (name.toLowerCase().includes("washing")) return ICONS["WashingMachine"];
        if (name.toLowerCase().includes("light")) return ICONS["Lightbulb"];
        if (name.toLowerCase().includes("fridge")) return ICONS["Snowflake"];
        if (name.toLowerCase().includes("heater")) return ICONS["Flame"];
        return ICONS["Zap"];
    };

    if (isLoading) {
        return <div className="space-y-4">{[1, 2, 3].map(i => <Skeleton key={i} className="h-16 w-full rounded-xl" />)}</div>;
    }

    return (
        <div className="space-y-6 pb-20">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Appliances</h1>
                    <p className="text-muted-foreground">Manage and monitor your devices</p>
                </div>
                <Button className="md:hidden">Filter</Button>
            </div>

            {/* Desktop View */}
            <ApplianceTable
                data={appliances}
                onToggle={handleToggle}
                onSelect={handleSelect}
                icons={ICONS}
            />

            {/* Mobile View */}
            <div className="md:hidden">
                {appliances.map(item => (
                    <ApplianceCard
                        key={item.id}
                        item={item}
                        onToggle={handleToggle}
                        onSelect={handleSelect}
                        icon={getIcon(item.name)}
                    />
                ))}
            </div>

            <ApplianceDrawer
                open={drawerOpen}
                onOpenChange={setDrawerOpen}
                appliance={selectedAppliance}
                icon={selectedAppliance ? getIcon(selectedAppliance.name) : ICONS["Zap"]}
            />
        </div>
    );
}
