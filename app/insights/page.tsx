"use client";

import { useMockAPI } from "@/hooks/useMockAPI";
import { MOCK_DATA } from "@/lib/mockData";
import { Chart } from "@/components/Chart";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Leaf, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function InsightsPage() {
    const { data, isLoading } = useMockAPI("insights", MOCK_DATA.insights);

    // Mock monthly data for chart
    const monthlyData = [
        { name: "Jan", kwh: 120, co2: 50 },
        { name: "Feb", kwh: 110, co2: 45 },
        { name: "Mar", kwh: 140, co2: 58 },
        { name: "Apr", kwh: 130, co2: 52 },
        { name: "May", kwh: 150, co2: 60 },
        { name: "Jun", kwh: 160, co2: 65 },
    ];

    if (isLoading || !data) {
        return <div className="space-y-4">{[1, 2, 3].map(i => <Skeleton key={i} className="h-64 w-full rounded-xl" />)}</div>;
    }

    // Energy Score Color
    let scoreColor = "text-green-500";
    if (data.energy_score < 70) scoreColor = "text-yellow-500";
    if (data.energy_score < 50) scoreColor = "text-red-500";

    return (
        <div className="space-y-6 pb-20">
            <div>
                <h1 className="text-3xl font-bold">Insights & CO₂</h1>
                <p className="text-muted-foreground">Analyze your environmental impact</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Energy Score */}
                <Card className="glass-card flex flex-col justify-center items-center py-8">
                    <div className="relative h-40 w-40 flex items-center justify-center">
                        <svg className="h-full w-full rotate-[-90deg]" viewBox="0 0 36 36">
                            <path
                                className="text-muted-foreground/10"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                            />
                            <path
                                className={scoreColor}
                                strokeDasharray={`${data.energy_score}, 100`}
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                            />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                            <span className={`text-5xl font-bold ${scoreColor}`}>{data.energy_score}</span>
                            <span className="text-sm font-medium text-muted-foreground">Energy Score</span>
                        </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4 max-w-xs text-center">
                        Top 20% of efficient homes in your area. Keep it up!
                    </p>
                </Card>

                {/* CO2 Impact */}
                <Card className="glass-card bg-green-500/5 border-green-500/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Leaf className="h-5 w-5 text-green-500" /> Carbon Footprint
                        </CardTitle>
                        <CardDescription>Estimated CO₂ emissions based on usage</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[200px]">
                            <Chart data={monthlyData} xKey="name" yKey="co2" color="#22c55e" height={200} unit="kg" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Monthly Usage */}
            <Card className="glass-card">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-primary" /> Monthly Consumption
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-[250px]">
                        <Chart data={monthlyData} xKey="name" yKey="kwh" height={250} unit=" kWh" />
                    </div>
                </CardContent>
            </Card>

            {/* Top Devices */}
            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Top Consuming Devices</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {data.top_devices.map((device, i) => (
                        <div key={i} className="flex items-center justify-between">
                            <div className="space-y-1 flex-1">
                                <div className="flex justify-between mb-1">
                                    <span className="text-sm font-medium">{device.name}</span>
                                    <span className="text-sm text-muted-foreground">{device.share}%</span>
                                </div>
                                <Progress value={device.share} className="h-2" />
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}
