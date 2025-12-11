"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Moon, Sun, Users, Shield, Bell, Lock } from "lucide-react";
import { useTheme } from "next-themes";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
    const { setTheme, theme } = useTheme();

    return (
        <div className="space-y-6 pb-20 max-w-4xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold">Settings</h1>
                <p className="text-muted-foreground">Manage preferences and access control</p>
            </div>

            <div className="space-y-6">

                {/* Appearance */}
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Sun className="h-5 w-5" /> Appearance</CardTitle>
                        <CardDescription>Customize the interface look and feel.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="dark-mode" className="flex flex-col gap-1">
                                <span>Dark Mode</span>
                                <span className="font-normal text-xs text-muted-foreground">Switch between light and dark themes.</span>
                            </Label>
                            <Switch
                                id="dark-mode"
                                checked={theme === 'dark'}
                                onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Family Access */}
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5" /> Family Access</CardTitle>
                        <CardDescription>Manage who can control appliances.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {[
                            { name: 'You', role: 'Admin', initial: 'Y' },
                            { name: 'Spouse', role: 'Editor', initial: 'S' },
                            { name: 'Kid', role: 'Viewer', initial: 'K' },
                        ].map((member, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarFallback>{member.initial}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-medium text-sm">{member.name}</p>
                                        <p className="text-xs text-muted-foreground">{member.role}</p>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm">Manage</Button>
                            </div>
                        ))}
                        <Button className="w-full" variant="secondary">Add Member</Button>
                    </CardContent>
                </Card>

                {/* Safety & Permissions */}
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Shield className="h-5 w-5" /> Safety & Permissions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="child-lock">Child Lock</Label>
                            <Switch id="child-lock" />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                            <Label htmlFor="remote-access">Remote Access (Outside Home)</Label>
                            <Switch id="remote-access" defaultChecked />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                            <Label htmlFor="overload-prot">Auto-Overload Protection</Label>
                            <Switch id="overload-prot" defaultChecked disabled />
                        </div>
                    </CardContent>
                </Card>

            </div>
        </div>
    );
}
