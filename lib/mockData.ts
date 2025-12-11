import { LucideIcon, WashingMachine, Lightbulb, Tv, Home, PieChart, Zap, Settings, AlertCircle, CreditCard, Calendar } from "lucide-react";

// Types
export interface KPI {
    today_usage_kwh: number;
    estimated_bill: number;
    co2_today: number;
}

export interface FavoriteItem {
    id: string;
    name: string;
    state: "ON" | "OFF";
    power: number; // Watts
    icon?: string;
}

export interface Suggestion {
    title: string;
    savings: number;
}

export interface Appliance {
    id: string;
    name: string;
    room: string;
    state: "ON" | "OFF";
    power: number;
    today_kwh: number;
}

export interface Schedule {
    id: string;
    name: string;
    days: string[];
    time: string;
}

export interface BillingData {
    last_bill: { month: string; amount: number };
    prediction: { next_bill: number; confidence: number };
    history: { month: string; kwh: number; amount: number }[];
}

export interface InsightData {
    energy_score: number;
    top_devices: { name: string; share: number }[];
}

export interface UsageHistoryPoint {
    date: string;
    kwh: number;
}

// Mock Data
export const MOCK_DATA = {
    home: {
        kpi: {
            today_usage_kwh: 3.4,
            estimated_bill: 245,
            co2_today: 1.12
        } as KPI,
        favorites: [
            { id: "1", name: "Washing Machine", state: "OFF", power: 0, icon: "WashingMachine" },
            { id: "2", name: "Light", state: "ON", power: 40, icon: "Lightbulb" },
            { id: "3", name: "Fridge", state: "ON", power: 110, icon: "Snowflake" },
            { id: "4", name: "Heater", state: "OFF", power: 0, icon: "Flame" }
        ] as FavoriteItem[],
        suggestion: {
            title: "Run washing machine at 2 AM",
            savings: 30
        } as Suggestion
    },
    appliances: [
        { id: "1", name: "Washing Machine", room: "Laundry", state: "OFF", power: 0, today_kwh: 0.3 },
        { id: "2", name: "Fridge", room: "Kitchen", state: "ON", power: 112, today_kwh: 1.1 },
        { id: "3", name: "Heater", room: "Bedroom", state: "OFF", power: 0, today_kwh: 0.0 }
    ] as Appliance[],
    applianceDetail: {
        chart: [
            { date: "2025-01-01", kwh: 1.2 },
            { date: "2025-01-02", kwh: 0.8 },
            { date: "2025-01-03", kwh: 1.6 }
        ] as UsageHistoryPoint[]
    },
    schedules: {
        templates: ["Laundry (low tariff)", "Night Economy", "Pre-heat Mode"],
        userSchedules: [
            { id: "s1", name: "Laundry Night", days: ["Mon", "Wed", "Fri"], time: "02:00–04:00" },
            { id: "s2", name: "Morning Lights", days: ["Daily"], time: "06:00–07:00" }
        ] as Schedule[]
    },
    billing: {
        last_bill: { month: "Nov", amount: 420 },
        prediction: { next_bill: 450, confidence: 0.78 },
        history: [
            { month: "Oct", kwh: 62, amount: 390 },
            { month: "Sep", kwh: 70, amount: 410 }
        ]
    } as BillingData,
    insights: {
        energy_score: 78,
        top_devices: [
            { name: "Fridge", share: 34 },
            { name: "Heater", share: 22 },
            { name: "Washing Machine", share: 15 }
        ]
    } as InsightData
};
