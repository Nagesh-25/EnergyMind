import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface SuggestionCardProps {
    title: string;
    savings: number;
    onApply: () => void;
    onDismiss: () => void;
    className?: string;
}

export function SuggestionCard({ title, savings, onApply, onDismiss, className }: SuggestionCardProps) {
    return (
        <Card className={cn(
            "glass-card border-l-4 border-l-yellow-500 overflow-hidden relative",
            className
        )}>
            <div className="absolute top-0 right-0 p-1">
                <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-foreground" onClick={onDismiss}>
                    <X className="h-3 w-3" />
                </Button>
            </div>
            <CardContent className="p-4 flex flex-col gap-3">
                <div className="flex items-start gap-3">
                    <div className="p-2 rounded-full bg-yellow-500/10 text-yellow-500 shrink-0">
                        <Lightbulb className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="font-semibold text-sm">{title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Save approx <span className="text-green-500 font-bold">₹{savings}/week</span></p>
                    </div>
                </div>
                <div className="flex gap-2 w-full mt-1">
                    <Button size="sm" className="w-full h-8 text-xs bg-primary/90 hover:bg-primary" onClick={onApply}>
                        <Check className="h-3 w-3 mr-1" /> Apply
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
