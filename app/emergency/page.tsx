"use client";

import { Button } from "@/components/ui/button";
import { TriangleAlert, Power } from "lucide-react";
import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

export default function EmergencyPage() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(false);

    const handleConfirm = () => {
        setActive(true);
        setOpen(false);
        toast.error("EMERGENCY MODE ACTIVATED", {
            description: "All non-essential appliances turned OFF. Monitoring critical systems."
        });
    };

    const handleDeactivate = () => {
        setActive(false);
        toast.success("Emergency Mode Deactivated", {
            description: "Systems restored to normal operation."
        });
    };

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center space-y-8 pb-20">

            {!active ? (
                <>
                    <div className="space-y-4 max-w-md mx-auto">
                        <div className="mx-auto h-24 w-24 rounded-full bg-destructive/10 flex items-center justify-center animate-pulse">
                            <TriangleAlert className="h-12 w-12 text-destructive" />
                        </div>
                        <h1 className="text-4xl font-black tracking-tighter text-destructive">EMERGENCY SHUTDOWN</h1>
                        <p className="text-muted-foreground text-lg">
                            Instantly turn off all non-essential appliances to prevent overload or hazard.
                        </p>
                    </div>

                    <Button
                        variant="destructive"
                        size="lg"
                        className="h-32 w-32 rounded-full shadow-[0_0_40px_rgba(239,68,68,0.5)] hover:shadow-[0_0_60px_rgba(239,68,68,0.8)] transition-all scale-100 hover:scale-105 active:scale-95 text-xl font-bold border-4 border-destructive-foreground/20"
                        onClick={() => setOpen(true)}
                    >
                        STOP
                    </Button>
                </>
            ) : (
                <>
                    <div className="space-y-4 max-w-md mx-auto animate-in zoom-in duration-500">
                        <div className="mx-auto h-32 w-32 rounded-full bg-green-500/10 flex items-center justify-center">
                            <Power className="h-16 w-16 text-green-500" />
                        </div>
                        <h1 className="text-3xl font-bold text-foreground">Safe Mode Active</h1>
                        <p className="text-muted-foreground">
                            All non-essential loads are disconnected. Mains are stable.
                        </p>
                        <Button
                            variant="outline"
                            size="lg"
                            className="mt-8 border-green-500 text-green-500 hover:bg-green-500/10"
                            onClick={handleDeactivate}
                        >
                            Restore Power
                        </Button>
                    </div>
                </>
            )}

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="border-destructive/50 shadow-2xl shadow-destructive/20 glass">
                    <DialogHeader>
                        <DialogTitle className="text-destructive flex items-center gap-2 text-xl">
                            <TriangleAlert className="h-5 w-5" /> Confirm Emergency Stop
                        </DialogTitle>
                        <DialogDescription className="text-base text-foreground/80 pt-2">
                            Are you sure? This will immediately cut power to:
                        </DialogDescription>
                        <div className="text-base text-foreground/80">
                            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-muted-foreground">
                                <li>Air Conditioning</li>
                                <li>Water Heaters</li>
                                <li>Washing Machines</li>
                                <li>Dishwashers</li>
                                <li>EV Chargers</li>
                            </ul>
                            <p className="mt-2 font-semibold">Lights and Fridge will remain ON.</p>
                        </div>
                    </DialogHeader>
                    <DialogFooter className="gap-2 sm:gap-0 mt-4">
                        <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                        <Button variant="destructive" onClick={handleConfirm} className="w-full sm:w-auto">Confirm Shutdown</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
