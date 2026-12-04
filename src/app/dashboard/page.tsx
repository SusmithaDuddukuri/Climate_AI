"use client";

import { useState } from "react";
import Link from "next/link";

const metricCards = [
  { title: "Total Emissions", value: "12,847", unit: "tCOâ‚‚e", change: "-8.2%", up: false, icon: "ðŸ“‰" },
  { title: "Renewable Share", value: "67.4", unit: "%", change: "+4.1%", up: true, icon: "â˜€ï¸" },
  { title: "Carbon Intensity", value: "0.42", unit: "tCOâ‚‚e/MWh", change: "-12%", up: false, icon: "âš¡" },
  { title: "Offset Credits", value: "3,210", unit: "tCOâ‚‚e", change: "+18%", up: true, icon: "ðŸŒ³" },
];

const recentActivities = [
  { time: "2 min ago", text: "Solar farm #3 output exceeded forecast by 12%", type: "success" },
  { time: "18 min ago", text: "New Scope 3 data ingested from supply-chain API", type: "info" },
  { time: "1 hr ago", text: "AI recommended 3 efficiency measures for Building A", type: "ai" },
  { time: "3 hr ago", text: "Carbon credit purchase of 500 tCOâ‚‚e completed", type: "success" },
  { time: "5 hr ago", text: "Monthly GHG report generated and shared with board", type: "info" },
];

const monthlyData = [
  { month: "Jan", emissions: 1420, renewable: 58 },
  { month: "Feb", emissions: 1380, renewable: 61 },
  { month: "Mar", emissions: 1290, renewable: 63 },
  { month: "Apr", emissions: 1210, renewable: 65 },
  { month: "May", emissions: 1150, renewable: 66 },
  { month: "Jun", emissions: 1080, renewable: 67 },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedMetric, setSelectedMetric] = useState(0);

  const handleExportCSV = () => {
    const rows = [
      ["Metric", "Value", "Unit", "Change"],
      ...metricCards.map((metric) => [
        metric.title,
        metric.value,
        metric.unit,
        metric.change,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "climateai-dashboard-metrics.csv";
    link.click();
    URL.revokeObjectURL(url);
  };


  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="mt-1 text-slate-400">
            Real-time overview of your climate performance
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExportCSV} className="btn-secondary text-sm">Export CSV</button>
          <Link href="/insights" className="btn-primary text-sm">
            View AI Insights
          </Link>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metricCards.map((m, i) => (
          <button
            key={m.title}
            onClick={() => setSelectedMetric(i)}
            className={`card-hover rounded-2xl border p-5 text-left transition ${
              selectedMetric === i
                ? "border-green-500 bg-green-500/10"
                : "border-border bg-card"
            }`}
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-2xl">{m.icon}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  m.up ? "bg-green-500/20 text-green-400" : "bg-emerald-500/20 text-emerald-400"
                }`}
              >
                {m.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-white">
              {m.value}
              <span className="ml-1 text-sm font-normal text-muted">{m.unit}</span>
            </div>
            <div className="mt-1 text-sm text-slate-400">{m.title}</div>
          </button>
        ))}
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-2 border-b border-border">
        {["overview", "trends", "alerts"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium capitalize transition ${
              activeTab === tab
                ? "border-b-2 border-green-500 text-green-400"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Chart Area */}
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-white">
            Emissions vs Renewable Share (2026)
          </h3>
          <div className="space-y-4">
            {monthlyData.map((d) => (
              <div key={d.month} className="flex items-center gap-4">
                <span className="w-10 text-sm text-slate-400">{d.month}</span>
                <div className="flex-1">
                  <div className="mb-1 flex justify-between text-xs text-muted">
                    <span>{d.emissions} tCOâ‚‚e</span>
                    <span>{d.renewable}% renewable</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${100 - (d.emissions / 1500) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-white">
            Live Activity
          </h3>
          <div className="space-y-4">
            {recentActivities.map((a, i) => (
              <div key={i} className="flex gap-3">
                <div
                  className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                    a.type === "success"
                      ? "bg-green-400"
                      : a.type === "ai"
                      ? "bg-purple-400"
                      : "bg-cyan-400"
                  }`}
                />
                <div>
                  <p className="text-sm text-slate-300">{a.text}</p>
                  <p className="text-xs text-muted">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 w-full rounded-lg border border-border py-2 text-sm text-slate-400 hover:bg-slate-800">
            View all activity
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link
          href="/carbon"
          className="card-hover flex items-center gap-4 rounded-2xl border border-border bg-card p-5"
        >
          <span className="text-3xl">ðŸ“Š</span>
          <div>
            <div className="font-semibold text-white">Carbon Tracker</div>
            <div className="text-sm text-muted">Log new emissions data</div>
          </div>
        </Link>
        <Link
          href="/energy"
          className="card-hover flex items-center gap-4 rounded-2xl border border-border bg-card p-5"
        >
          <span className="text-3xl">âš¡</span>
          <div>
            <div className="font-semibold text-white">Energy Mix</div>
            <div className="text-sm text-muted">Optimize renewable sources</div>
          </div>
        </Link>
        <Link
          href="/insights"
          className="card-hover flex items-center gap-4 rounded-2xl border border-border bg-card p-5"
        >
          <span className="text-3xl">ðŸ¤–</span>
          <div>
            <div className="font-semibold text-white">AI Insights</div>
            <div className="text-sm text-muted">Get reduction recommendations</div>
          </div>
        </Link>
      </div>
    </div>
  );
}


