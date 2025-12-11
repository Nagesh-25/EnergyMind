"use client";

import { useMockAPI } from "@/hooks/useMockAPI";
import { MOCK_DATA } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress"; // Need to install? I installed 'progress' earlier.
import { IndianRupee, TrendingUp, TrendingDown, Receipt } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"; // Reuse table components

export default function BillingPage() {
    const { data, isLoading } = useMockAPI("billing", MOCK_DATA.billing);

    if (isLoading || !data) {
        return <div className="space-y-4">{[1, 2].map(i => <Skeleton key={i} className="h-40 w-full rounded-xl" />)}</div>;
    }

    // Calculate percentage difference
    const nextBillDiff = ((data.prediction.next_bill - data.last_bill.amount) / data.last_bill.amount) * 100;

    return (
        <div className="space-y-6 pb-20">
            <div>
                <h1 className="text-3xl font-bold">Billing & Payments</h1>
                <p className="text-muted-foreground">Track your expenses and predictions</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Last Bill */}
                <Card className="glass-card bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <Receipt className="h-4 w-4" /> Last Month Bill ({data.last_bill.month})
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold flex items-baseline gap-1">
                            <span className="text-muted-foreground text-2xl">₹</span>
                            {data.last_bill.amount}
                        </div>
                        <div className="mt-4 flex gap-2">
                            <div className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-medium">Paid</div>
                            <div className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">Download Invoice</div>
                        </div>
                    </CardContent>
                </Card>

                {/* Prediction */}
                <Card className="glass-card">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Projected Bill (Next Month)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold flex items-baseline gap-1">
                            <span className="text-muted-foreground text-2xl">₹</span>
                            {data.prediction.next_bill}
                        </div>
                        <div className={`flex items-center gap-1 mt-1 text-sm ${nextBillDiff > 0 ? 'text-red-500' : 'text-green-500'}`}>
                            {nextBillDiff > 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                            <span>{Math.abs(nextBillDiff).toFixed(1)}% {nextBillDiff > 0 ? 'higher' : 'lower'} than last month</span>
                        </div>
                        <div className="mt-4 space-y-1">
                            <div className="flex justify-between text-xs text-muted-foreground mb-1">
                                <span>Confidence Score</span>
                                <span>{data.prediction.confidence * 100}%</span>
                            </div>
                            <Progress value={data.prediction.confidence * 100} className="h-2" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* History */}
            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Billing History</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Month</TableHead>
                                <TableHead>Consumption (kWh)</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                                <TableHead className="text-right">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {data.history.map((item, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-medium">{item.month}</TableCell>
                                    <TableCell>{item.kwh}</TableCell>
                                    <TableCell className="text-right">₹{item.amount}</TableCell>
                                    <TableCell className="text-right">
                                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-500">
                                            Paid
                                        </span>
                                    </TableCell>
                                </TableRow>
                            ))}
                            <TableRow>
                                <TableCell className="font-medium">{data.last_bill.month}</TableCell>
                                <TableCell>?</TableCell>
                                <TableCell className="text-right">₹{data.last_bill.amount}</TableCell>
                                <TableCell className="text-right">
                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-500">
                                        Paid
                                    </span>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

        </div>
    );
}
