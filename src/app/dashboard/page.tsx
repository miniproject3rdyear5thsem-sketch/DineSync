import { DashboardView } from "@/components/dashboard/dashboard-view";
import type { DashboardDTO } from "@/types/dashboard";

const demoDashboard: DashboardDTO = {
  today: {
    sales: 18500,
    orders: 42,
    aov: 440.48,
    tax: 925,
    discount: 450,
  },
  yesterdaySales: 16200,

  month: {
    sales: 325000,
    orders: 735,
    aov: 442.18,
    tax: 16250,
    discount: 7200,
  },
  lastMonthSales: 298000,

  openNow: {
    count: 5,
    value: 2450,
    oldestMinutes: 18,
  },

  occupancy: {
    occupied: 8,
    total: 12,
  },

  voidsToday: 1,

  paymentMixToday: [
    { mode: "UPI", amount: 10500 },
    { mode: "CASH", amount: 5000 },
    { mode: "CARD", amount: 3000 },
  ],

  orderTypeToday: [
    { type: "DINE_IN", orders: 30 },
    { type: "TAKEAWAY", orders: 9 },
    { type: "DELIVERY", orders: 3 },
  ],

  trend: [
    { date: "2026-12-04", label: "4", sales: 12500 },
    { date: "2026-12-05", label: "5", sales: 15800 },
    { date: "2026-12-06", label: "6", sales: 14200 },
    { date: "2026-12-07", label: "7", sales: 18900 },
    { date: "2026-12-08", label: "8", sales: 16500 },
    { date: "2026-12-09", label: "9", sales: 16200 },
    { date: "2026-12-10", label: "10", sales: 18500 },
  ],

  topItemsToday: [
    { name: "Paneer Butter Masala", quantity: 18 },
    { name: "Chicken Biryani", quantity: 15 },
    { name: "Masala Dosa", quantity: 12 },
    { name: "Veg Fried Rice", quantity: 9 },
    { name: "Butter Naan", quantity: 24 },
  ],
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="mx-4 mt-4 rounded-lg border bg-muted/40 px-4 py-3 text-sm">
        <strong>Demonstration Mode</strong>
        <p className="text-muted-foreground">
          All dashboard figures are sample data and do not represent
          live restaurant transactions.
        </p>
      </div>

      <DashboardView data={demoDashboard} lowStock={3} />
    </div>
  );
}