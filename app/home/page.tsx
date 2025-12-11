"use client";

import { useMockAPI } from "@/hooks/useMockAPI";
import { useMockWebSocket } from "@/hooks/useMockWebSocket";
import { MOCK_DATA, FavoriteItem } from "@/lib/mockData";
import { KPICard } from "@/components/KPI";
import { QuickControlTile } from "@/components/QuickControlTile";
import { SuggestionCard } from "@/components/SuggestionCard";
import { Zap, IndianRupee, Leaf, WashingMachine, Lightbulb, Snowflake, Flame } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

// Map string icon names to Lucide components
const ICON_MAP: Record<string, any> = {
    WashingMachine,
    Lightbulb,
    Snowflake,
    Flame,
    Zap
};

export default function HomePage() {
    const { data, isLoading } = useMockAPI("home", MOCK_DATA.home);
    const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
    const [suggestionVisible, setSuggestionVisible] = useState(true);
    const [livePower, setLivePower] = useState(0);

    // Initialize state when data loads
    useEffect(() => {
        if (data) {
            setFavorites(data.favorites);
            setLivePower(1240); // Initial mock total power
        }
    }, [data]);

    // Simulate live power updates for an "active" feel (e.g. updating the usage KPI slightly)
    useMockWebSocket((update) => {
        setLivePower(prev => prev + (Math.random() > 0.5 ? 10 : -10));
    }, 2000);

    const handleToggle = (id: string) => {
        setFavorites(prev => prev.map(item => {
            if (item.id === id) {
                const newState = item.state === "ON" ? "OFF" : "ON";
                // Show toast
                toast.success(`${item.name} turned ${newState}`, {
                    description: newState === "ON" ? "Consuming power now" : "Power consumption stopped"
                });
                return {
                    ...item,
                    state: newState,
                    power: newState === "ON" ? (item.power || 40) : 0
                };
            }
            return item;
        }));
    };

    const handleSuggestionDismiss = () => {
        setSuggestionVisible(false);
    };

    const handleSuggestionApply = () => {
        toast.success("Schedule Updated", {
            description: "Washing machine scheduled for 2 AM"
        });
        setSuggestionVisible(false);
    };

    if (isLoading || !data) {
        return (
            <div className="space-y-8 animate-pulse">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => <Skeleton key={i} className="h-32 w-full rounded-xl bg-card/20" />)}
                </div>
                <Skeleton className="h-40 w-full rounded-xl bg-card/20" />
                <Skeleton className="h-24 w-full rounded-xl bg-card/20" />
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-20">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground mt-1">Welcome back! Here is your energy overview.</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <KPICard
                    title="Today's Usage"
                    value={data.kpi.today_usage_kwh}
                    unit="kWh"
                    icon={Zap}
                    trend={{ value: 12, isPositive: false }} // Usage up (bad)
                    delay={100}
                />
                <KPICard
                    title="Estimated Bill"
                    value={data.kpi.estimated_bill}
                    unit="₹"
                    icon={IndianRupee}
                    trend={{ value: 5, isPositive: true }} // Bill down (good)? Or just showing value. Let's assume red is increase in cost.
                    delay={200}
                />
                <KPICard
                    title="CO₂ Today"
                    value={data.kpi.co2_today}
                    unit="kg"
                    icon={Leaf}
                    className="text-green-500"
                    delay={300}
                />
            </div>

            {/* Suggestion */}
            {suggestionVisible && (
                <SuggestionCard
                    title={data.suggestion.title}
                    savings={data.suggestion.savings}
                    onApply={handleSuggestionApply}
                    onDismiss={handleSuggestionDismiss}
                    className="animate-in fade-in slide-in-from-top-4 duration-500"
                />
            )}

            {/* Quick Controls */}
            <div className="space-y-4">
                <h2 className="text-xl font-semibold tracking-tight">Quick Controls</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 glass rounded-2xl border border-white/10 md:w-fit">
                    {favorites.map((item) => {
                        const Icon = ICON_MAP[item.icon || "Zap"] || Zap;
                        return (
                            <QuickControlTile
                                key={item.id}
                                {...item}
                                icon={Icon}
                                onToggle={handleToggle}
                            />
                        );
                    })}
                </div>
            </div>

        </div>
    );
}
