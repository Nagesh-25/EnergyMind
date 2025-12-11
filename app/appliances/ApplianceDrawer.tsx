import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Appliance, MOCK_DATA } from "@/lib/mockData";
import { Chart } from "@/components/Chart";
import { useMockAPI } from "@/hooks/useMockAPI";
import { GaugeCircle, Activity, History, HeartPulse, LucideIcon } from "lucide-react";

interface ApplianceDrawerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    appliance: Appliance | null;
    icon: LucideIcon;
}

export function ApplianceDrawer({ open, onOpenChange, appliance, icon: Icon }: ApplianceDrawerProps) {
    const { data: detailData } = useMockAPI("detail", MOCK_DATA.applianceDetail);

    if (!appliance) return null;

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="sm:max-w-md md:w-[35vw] w-[90vw] glass border-l border-white/10 p-0 overflow-y-auto">
                {/* Header Section */}
                <div className="p-6 bg-gradient-to-b from-primary/10 to-transparent">
                    <SheetHeader className="mb-6">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-4">
                                <div className="h-16 w-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-inner">
                                    <Icon className="h-8 w-8 text-primary" />
                                </div>
                                <div>
                                    <SheetTitle className="text-2xl font-bold">{appliance.name}</SheetTitle>
                                    <SheetDescription className="text-base">{appliance.room}</SheetDescription>
                                </div>
                            </div>
                            <Badge variant={appliance.state === "ON" ? "default" : "outline"} className={appliance.state === "ON" ? "bg-green-500" : "text-muted-foreground"}>
                                {appliance.state}
                            </Badge>
                        </div>
                    </SheetHeader>

                    {/* Live Gauge */}
                    <div className="flex flex-col items-center justify-center py-6 relative">
                        <div className="relative">
                            <GaugeCircle className="h-40 w-40 text-muted-foreground/20" strokeWidth={1} />
                            <div className="absolute inset-0 flex items-center justify-center flex-col">
                                <span className="text-4xl font-bold tracking-tighter">{appliance.power}</span>
                                <span className="text-sm text-muted-foreground">watts</span>
                            </div>
                        </div>
                        {/* Simulated needle/progress logic via simple CSS or just static visual for mockup */}
                        <div className="absolute bottom-4 text-xs text-muted-foreground flex items-center gap-2">
                            <Activity className="h-3 w-3 animate-pulse text-green-500" /> Live Usage
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="px-6 py-4">
                    <Tabs defaultValue="overview" className="w-full">
                        <TabsList className="grid w-full grid-cols-4 bg-muted/50 p-1 rounded-xl">
                            <TabsTrigger value="overview">Info</TabsTrigger>
                            <TabsTrigger value="schedule">Schedule</TabsTrigger>
                            <TabsTrigger value="health">Health</TabsTrigger>
                            <TabsTrigger value="history">History</TabsTrigger>
                        </TabsList>

                        <TabsContent value="overview" className="mt-6 space-y-4">
                            <div className="p-4 rounded-xl bg-card/40 border border-white/5 space-y-2">
                                <h4 className="font-semibold text-sm">Specification</h4>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div className="text-muted-foreground">Model</div>
                                    <div className="text-right">Smart Gen 2</div>
                                    <div className="text-muted-foreground">Serial</div>
                                    <div className="text-right font-mono">SN-8293</div>
                                    <div className="text-muted-foreground">Voltage</div>
                                    <div className="text-right">220-240V</div>
                                </div>
                            </div>
                        </TabsContent>

                        <TabsContent value="schedule" className="mt-6">
                            <div className="flex flex-col items-center justify-center py-8 text-muted-foreground text-sm">
                                <History className="h-8 w-8 mb-2 opacity-50" />
                                No schedules set
                            </div>
                        </TabsContent>

                        <TabsContent value="health" className="mt-6">
                            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-3">
                                <HeartPulse className="h-5 w-5 text-green-500" />
                                <div>
                                    <p className="font-medium text-green-500">Device Healthy</p>
                                    <p className="text-xs text-muted-foreground">No maintenance required</p>
                                </div>
                            </div>
                        </TabsContent>

                        <TabsContent value="history" className="mt-6 space-y-4">
                            <h4 className="font-semibold text-sm">Usage Trend (Last 3 Days)</h4>
                            {detailData && (
                                <div className="h-[200px] w-full bg-card/20 rounded-xl p-2 border border-white/5">
                                    <Chart data={detailData.chart} xKey="date" yKey="kwh" unit=" kWh" height={180} />
                                </div>
                            )}
                        </TabsContent>
                    </Tabs>
                </div>

            </SheetContent>
        </Sheet>
    );
}
