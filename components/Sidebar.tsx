"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    Home,
    WashingMachine,
    Calendar,
    CreditCard,
    PieChart,
    Zap,
    Settings,
    Menu,
    X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useState } from "react";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";

const navItems = [
    { name: "Dashboard", href: "/home", icon: Home },
    { name: "Appliances", href: "/appliances", icon: WashingMachine },
    { name: "Schedules", href: "/schedules", icon: Calendar },
    { name: "Billing", href: "/billing", icon: CreditCard },
    { name: "Insights", href: "/insights", icon: PieChart },
    { name: "Emergency", href: "/emergency", icon: Zap, variant: "destructive" },
    { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Mobile Trigger */}
            <div className="md:hidden fixed top-4 left-4 z-50">
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon" className="glass shadow-lg relative z-50">
                            <Menu className="h-5 w-5" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-[80vw] p-0 border-r-0 bg-transparent shadow-none">
                        <VisuallyHidden.Root>
                            <SheetTitle>Navigation Menu</SheetTitle>
                        </VisuallyHidden.Root>
                        <div className="h-full w-full glass p-6 flex flex-col gap-6">
                            <div className="flex items-center gap-2 px-2">
                                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                                    S
                                </div>
                                <span className="font-bold text-xl tracking-tight">SmartMeter</span>
                            </div>
                            <NavList items={navItems} pathname={pathname} setOpen={setOpen} />
                        </div>
                    </SheetContent>
                </Sheet>
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden md:flex flex-col w-64 fixed inset-y-0 left-0 z-40 p-4">
                <div className="h-full glass rounded-3xl flex flex-col p-4 border border-white/20">
                    <div className="flex items-center gap-3 px-4 py-4 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-primary/25">
                            <Zap className="h-6 w-6" />
                        </div>
                        <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                            SmartMeter
                        </span>
                    </div>

                    <NavList items={navItems} pathname={pathname} />

                    <div className="mt-auto px-4 py-4">
                        <div className="p-4 rounded-2xl bg-card/40 border border-white/10 backdrop-blur-sm">
                            <p className="text-xs font-medium text-muted-foreground mb-1">Energy Score</p>
                            <div className="flex items-end gap-1">
                                <span className="text-2xl font-bold">78</span>
                                <span className="text-sm text-green-500 font-medium mb-1">Good</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

function NavList({ items, pathname, setOpen }: { items: any[]; pathname: string; setOpen?: (open: boolean) => void }) {
    return (
        <nav className="flex-1 flex flex-col gap-2">
            {items.map((item) => {
                const isActive = pathname.startsWith(item.href);
                const Icon = item.icon;

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen?.(false)}
                        className={cn(
                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                            isActive
                                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                                : "hover:bg-white/10 text-muted-foreground hover:text-foreground",
                            item.variant === "destructive" && !isActive && "text-destructive hover:bg-destructive/10"
                        )}
                    >
                        {isActive && (
                            <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent pointer-events-none" />
                        )}
                        <Icon className={cn("h-5 w-5", isActive ? "text-white" : item.variant === "destructive" ? "text-destructive" : "text-muted-foreground group-hover:text-primary")} />
                        <span className="font-medium">{item.name}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
