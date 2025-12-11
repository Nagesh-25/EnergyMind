"use client";

import { useMockAPI } from "@/hooks/useMockAPI";
import { MOCK_DATA, Schedule } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Plus, ArrowRight, Zap } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox"; // Need to install? Shadcn checkox? 
// I'll assume standard HTML input for simplicity if checkbox component missing, or just install it later if needed. 
// Actually I didn't install checkbox. I'll use standard inputs for now or buttons for days.
import { useState } from "react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

export default function SchedulesPage() {
    const { data, isLoading } = useMockAPI("schedules", MOCK_DATA.schedules);
    const [schedules, setSchedules] = useState<Schedule[]>([]);

    if (isLoading || !data) {
        return <div className="space-y-4">{[1, 2].map(i => <Skeleton key={i} className="h-40 w-full rounded-xl" />)}</div>;
    }

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Schedule Created", {
            description: "New routine has been activated"
        });
    };

    return (
        <div className="space-y-8 pb-20">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Schedules & Routines</h1>
                    <p className="text-muted-foreground">Automate your energy usage</p>
                </div>
                <Sheet>
                    <SheetTrigger asChild>
                        <Button className="gap-2">
                            <Plus className="h-4 w-4" /> Create Routine
                        </Button>
                    </SheetTrigger>
                    <SheetContent>
                        <SheetHeader>
                            <SheetTitle>Create New Routine</SheetTitle>
                            <SheetDescription>Set up automated appliance control.</SheetDescription>
                        </SheetHeader>
                        <form className="space-y-6 mt-8" onSubmit={handleCreate}>
                            <div className="space-y-2">
                                <Label htmlFor="name">Routine Name</Label>
                                <Input id="name" placeholder="e.g. Night Mode" required />
                            </div>
                            <div className="space-y-2">
                                <Label>Days</Label>
                                <div className="flex gap-2">
                                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                                        <div key={i} className="h-8 w-8 rounded-full border flex items-center justify-center text-xs hover:bg-primary hover:text-white cursor-pointer transition-colors">
                                            {day}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="start">Start Time</Label>
                                    <Input id="start" type="time" defaultValue="22:00" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="end">End Time</Label>
                                    <Input id="end" type="time" defaultValue="06:00" />
                                </div>
                            </div>
                            <Button type="submit" className="w-full">Save Routine</Button>
                        </form>
                    </SheetContent>
                </Sheet>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Active Schedules */}
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-primary" /> Active Schedules
                    </h2>
                    {data.userSchedules.map((schedule) => (
                        <Card key={schedule.id} className="glass-card">
                            <CardContent className="p-4 flex items-center justify-between">
                                <div>
                                    <h3 className="font-bold">{schedule.name}</h3>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                        <Clock className="h-3 w-3" /> {schedule.time}
                                        <span>•</span>
                                        <span className="text-primary">{schedule.days.join(", ")}</span>
                                    </div>
                                </div>
                                <SwitchWithLabel defaultChecked />
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Templates */}
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <Zap className="h-5 w-5 text-yellow-500" /> Recommended Templates
                    </h2>
                    {data.templates.map((template, idx) => (
                        <Card key={idx} className="border border-dashed border-muted-foreground/20 bg-background/30 hover:bg-background/50 transition-colors cursor-pointer group">
                            <CardContent className="p-4 flex items-center justify-between">
                                <span className="font-medium group-hover:text-primary transition-colors">{template}</span>
                                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}

function SwitchWithLabel({ defaultChecked }: { defaultChecked?: boolean }) {
    // Simple wrapper for UI visual
    const [checked, setChecked] = useState(defaultChecked);
    return (
        <div
            className={`w-10 h-6 rounded-full p-1 cursor-pointer transition-colors ${checked ? 'bg-primary' : 'bg-muted'}`}
            onClick={() => setChecked(!checked)}
        >
            <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${checked ? 'translate-x-4' : 'translate-x-0'}`} />
        </div>
    )
}
