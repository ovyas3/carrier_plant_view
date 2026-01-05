"use client";

import React, { useState } from "react";
import {
  MetricCard,
  UnifiedCard,
  TableWithStickyColumns as StickyTable,
} from "@instavans/uimodules";
import { HorizontalTabNavigator } from "@/components/HorizontalTabNavigator";
import { GlobalFilters, GlobalFilterState } from "@/components/GlobalFilters";
import { ExecutionFunnel } from "@/components/ExecutionFunnel";
import { ExceptionsWorkbench } from "@/components/ExceptionsWorkbench";
import { LoadDashboardTable } from "@/components/LoadDashboardTable";
import FunnelChart from "@/components/FunnelChart";
import {
  summaryMetrics,
  funnelStages,
  funnelByMill,
  funnelByProduct,
  funnelByZone,
  topDrivers,
  vehicleMix,
  carrierFunnelStages,
} from "@/lib/mockData";
import {
  LayoutDashboard,
  Calendar,
  ChevronRight,
  TrendingUp,
  MapPin,
  Factory,
  Box,
  Truck,
  Trophy,
  LayoutGrid,
  List,
} from "lucide-react";

export default function PlaneOverview() {
  const [activeTab, setActiveTab] = useState("overview");
  const [viewMode, setViewMode] = useState<"funnel" | "simple">("funnel");
  const [fromDate, setFromDate] = useState("2026-01-06");
  const [toDate, setToDate] = useState("2026-01-09");
  const [filters, setFilters] = useState<GlobalFilterState>({
    zones: [],
    mills: [],
    materials: [],
    states: [],
    shippers: [],
    shipToParty: null,
  });

  const [groupBy, setGroupBy] = useState<
    "Overall" | "Mill" | "Product" | "Zone"
  >("Overall");

  const exceptionsWorklistColumns = [
    {
      key: "select",
      label: "",
      width: 40,
      align: "center" as const,
      render: () => (
        <input
          type="checkbox"
          className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        />
      ),
    },
    { key: "line", label: "Line ID", width: 120 },
    { key: "mill", label: "Mill", width: 100 },
    { key: "stage", label: "Stage", width: 120 },
    {
      key: "age",
      label: "Age",
      width: 100,
      render: (row: any) => {
        const isCritical =
          row.age.includes("12h") ||
          (row.age.includes("h") && parseInt(row.age) > 6);
        const className = isCritical
          ? "text-red-600 font-bold"
          : "text-orange-600 font-medium";
        return <span className={className}>{row.age}</span>;
      },
    },
    { key: "reason", label: "Reason Code", width: 150 },
    {
      key: "action",
      label: "Action",
      width: 100,
      render: (row: any) => (
        <button className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-1 rounded border border-indigo-100 hover:bg-indigo-100 font-bold uppercase">
          {row.action}
        </button>
      ),
    },
  ];

  // Helper to get grouped data based on selection
  const getGroupedData = () => {
    switch (groupBy) {
      case "Mill":
        return funnelByMill;
      case "Product":
        return funnelByProduct;
      case "Zone":
        return funnelByZone;
      default:
        return [];
    }
  };

  const groupedData = getGroupedData();

  return (
    <div className="min-h-screen bg-[var(--color-bg-app)] text-slate-800 font-sans pb-10">
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wide">
              <span>Operations</span>
              <ChevronRight size={14} />
              <span className="text-indigo-600">Overview</span>
            </div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                Carrier Load Dashboard{" "}
                <span className="text-slate-400 font-normal">
                  #EXE-2024-12-26
                </span>
              </h1>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                Live
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 bg-slate-50 rounded-md border border-slate-200 px-3 py-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-500">
                  From:
                </span>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="bg-transparent text-sm font-medium text-slate-600 outline-none cursor-pointer"
                />
              </div>
              <div className="w-px h-4 bg-slate-300 mx-1"></div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-500">To:</span>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="bg-transparent text-sm font-medium text-slate-600 outline-none cursor-pointer"
                />
              </div>
            </div>
            <button className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg text-sm font-semibold shadow-md hover:bg-indigo-900 transition-colors">
              Export Report
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 max-w-[1600px] mx-auto space-y-6 animate-in fade-in duration-500">
        {/* Tab Navigation */}
        <div className="px-2">
          <HorizontalTabNavigator
            tabs={[
              // { key: "load-list", label: "Load List", count: 127 },
              { key: "overview", label: "Execution Overview" },
              {
                key: "exceptions",
                label: "Exceptions & Bottlenecks",
                count: 12,
              },
              { key: "carrier", label: "Carrier Performance" },
            ]}
            activeTab={activeTab}
            onTabClick={setActiveTab}
            activeColor="var(--color-primary)"
          />
        </div>

        {/* Global Filters */}
        <GlobalFilters filters={filters} onChange={setFilters} />

        {activeTab === "load-list" && <LoadDashboardTable />}

        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* ROW 1: KPIs + Dimensions */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              {/* Main Metrics (Top 3) */}
              <div className="xl:col-span-4 grid grid-cols-1 md:grid-cols-4 gap-5">
                {summaryMetrics.slice(0, 4).map((metric, idx) => (
                  <MetricCard
                    key={idx}
                    title={metric.title}
                    value={metric.value}
                    // subText={metric.subtitle}
                    // trend={metric.trend.isPositive ? "up" : "down"}
                    // trendValue={metric.trend.value}
                    iconColor={metric.iconColor}
                  />
                ))}
              </div>

              {/* Dimensions Block - 4 Clickable Summary Blocks */}
              {/* <div className="xl:col-span-2 bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-slate-100 p-1 flex items-center justify-between gap-1 overflow-x-auto">
                {dimensionMetrics.map((dim, i) => (
                  <div
                    key={i}
                    className="flex-1 min-w-[100px] hover:bg-slate-50 rounded-lg p-3 cursor-pointer group transition-colors text-center border-r border-slate-50 last:border-r-0"
                  >
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide group-hover:text-indigo-600 mb-1">
                      {dim.title}
                    </div>
                    <div className="text-xl font-bold text-slate-800">
                      {dim.value}
                    </div>
                    <div className="text-[10px] text-slate-400 font-medium">
                      {dim.subText}
                    </div>
                  </div>
                ))}
              </div> */}
            </div>

            {/* ROW 2: Execution Funnel (Dual Metrics) */}
            <div className="bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden flex flex-col">
              <div className="px-6 py-4 border-b border-slate-50 flex justify-between items-center bg-white">
                <h2 className="text-base font-bold text-slate-800 tracking-tight flex items-center gap-2">
                  <span className="w-1 h-4 rounded-full bg-[var(--color-primary)] block"></span>
                  Execution Funnel
                </h2>
                <div className="flex items-center gap-4">
                  {/* View Toggle (Only for Overall) */}
                  {groupBy === "Overall" && (
                    <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-200">
                      <button
                        onClick={() => setViewMode("funnel")}
                        className={`p-1.5 rounded-md transition-all ${
                          viewMode === "funnel"
                            ? "bg-white shadow text-indigo-600"
                            : "text-slate-400 hover:text-slate-600"
                        }`}
                        title="Funnel View"
                      >
                        <List size={14} />
                      </button>
                      <button
                        onClick={() => setViewMode("simple")}
                        className={`p-1.5 rounded-md transition-all ${
                          viewMode === "simple"
                            ? "bg-white shadow text-indigo-600"
                            : "text-slate-400 hover:text-slate-600"
                        }`}
                        title="Grid View"
                      >
                        <LayoutGrid size={14} />
                      </button>
                    </div>
                  )}

                  {/* Visual Mock for Group By */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-500">
                      Group By:
                    </span>
                    <select
                      value={groupBy}
                      onChange={(e) => setGroupBy(e.target.value as any)}
                      className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded px-2 py-1 outline-none"
                    >
                      <option>Overall</option>
                      <option>Mill</option>
                      <option>Product</option>
                      <option>Zone</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="p-6 overflow-x-auto">
                {/* Scenario 1: Overall (Single Row) - Funnel View */}
                {groupBy === "Overall" && viewMode === "funnel" && (
                  <FunnelChart data={funnelStages} />
                )}

                {/* Scenario 1b: Overall - Simple Grid View */}
                {groupBy === "Overall" && viewMode === "simple" && (
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                    {funnelStages.map((stage) => {
                      const showTruckCount =
                        stage.id !== "allocated" && stage.id !== "accepted";
                      return (
                        <div
                          key={stage.id}
                          className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center gap-2"
                        >
                          <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                            {stage.label}
                          </div>
                          <div className="mt-1">
                            <div className="text-xl font-bold text-slate-800">
                              {showTruckCount ? stage.count : stage.capacity}
                            </div>
                            {showTruckCount && (
                              <div className="text-xs text-slate-400 font-medium mt-1">
                                {stage.capacity}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Scenario 2: Grouped View (List of Funnels) */}
                {groupBy !== "Overall" && (
                  <div className="space-y-6">
                    {groupedData.map((group, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-50/50 rounded-lg border border-slate-200 p-4"
                      >
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                          <span className="text-sm font-bold text-slate-800">
                            {group.groupName}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-4 min-w-[800px]">
                          {group.stages.map((stage, i) => {
                            const showTruckCount =
                              stage.id !== "allocated" &&
                              stage.id !== "accepted";
                            return (
                              <div key={stage.id} className="relative flex-1">
                                {i < group.stages.length - 1 && (
                                  <div className="absolute top-1/2 -right-3 w-6 h-[2px] bg-slate-200 z-0" />
                                )}
                                <div className="relative z-10 bg-white border border-slate-200 rounded-lg p-3 shadow-sm flex flex-col items-center text-center gap-1">
                                  <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1 truncate px-1">
                                    {stage.label}
                                  </div>
                                  <div className="flex flex-col items-center">
                                    <span className="text-sm font-bold text-slate-800">
                                      {showTruckCount
                                        ? stage.count
                                        : stage.capacity}
                                    </span>
                                    {showTruckCount && (
                                      <span className="text-[10px] text-slate-400">
                                        {stage.capacity}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* ROW 3: Top Drivers & Vehicle Mix */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Top Drivers */}
              <div className="xl:col-span-2 bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-50 flex items-center gap-2">
                  <Trophy size={16} className="text-amber-500" />
                  <h2 className="text-base font-bold text-slate-800">
                    Top Drivers
                  </h2>
                  <span className="text-xs text-slate-400 font-medium ml-auto">
                    Volume Leaders
                  </span>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {topDrivers.map((driver, i) => (
                      <div
                        key={i}
                        className="bg-slate-50/50 rounded-lg p-4 border border-slate-100 hover:border-slate-200 transition-colors"
                      >
                        <div className="text-xs text-slate-500 font-medium mb-2 uppercase">
                          {driver.category}
                        </div>
                        <div
                          className="text-sm font-bold text-slate-800 truncate mb-1"
                          title={driver.name}
                        >
                          {driver.name}
                        </div>
                        <div className="flex justify-between items-end mt-2">
                          <div className="text-indigo-600 font-bold text-lg leading-none">
                            {driver.percentage}
                          </div>
                          <div className="text-xs text-slate-400 font-medium">
                            {driver.volume}
                          </div>
                        </div>
                        {/* Mini bar */}
                        <div className="w-full h-1.5 bg-slate-200 rounded-full mt-3 overflow-hidden">
                          <div
                            className="h-full bg-indigo-500 rounded-full"
                            style={{ width: driver.percentage }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Vehicle Mix (Restored) */}
              <div className="space-y-6">
                <UnifiedCard
                  title="Vehicle Mix"
                  valueBoxes={vehicleMix.map((m) => ({
                    label: `${m.type} (${m.capacity})`,
                    value: `${m.count} / ${m.volume}`,
                    color: "var(--color-primary)",
                    backgroundColor: "#F8F9FC",
                  }))}
                />
              </div>
            </div>
          </div>
        )}

        {/* Exceptions View */}
        {activeTab === "exceptions" && <ExceptionsWorkbench />}

        {/* Placeholder for Carrier Performance */}
        {activeTab === "carrier" && (
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden flex flex-col">
              <div className="px-6 py-4 border-b border-slate-50 flex justify-between items-center bg-white">
                <h2 className="text-base font-bold text-slate-800 tracking-tight flex items-center gap-2">
                  <span className="w-1 h-4 rounded-full bg-[var(--color-primary)] block"></span>
                  Carrier Execution Funnel
                </h2>
              </div>
              <div className="p-6 overflow-x-auto">
                <FunnelChart data={carrierFunnelStages} />
              </div>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <UnifiedCard
                title="Vehicle Mix"
                valueBoxes={vehicleMix.map((m) => ({
                  label: `${m.type} (${m.capacity})`,
                  value: `${m.count} / ${m.volume}`,
                  color: "var(--color-primary)",
                  backgroundColor: "#F8F9FC",
                }))}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
