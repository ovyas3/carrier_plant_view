"use client";

import React from "react";
import {
  MetricCard,
  TableWithStickyColumns as StickyTable,
} from "@instavans/uimodules";
import {
  exceptionSummaryBlocks,
  bottleneckHeatmapData,
  topExceptionReasons,
  exceptionsWorklistData,
} from "@/lib/mockData";
import {
  Download,
  ExternalLink,
  RefreshCw,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

export const ExceptionsWorkbench = () => {
  // Columns for the Worklist
  const worklistColumns = [
    {
      key: "line",
      label: "Line ID",
      width: 110,
      render: (row: any) => (
        <span className="font-semibold text-slate-700">{row.line}</span>
      ),
    },
    { key: "mill", label: "Mill", width: 100 },
    { key: "state", label: "State", width: 110 },
    { key: "transporter", label: "Transporter", width: 160 },
    {
      key: "stage",
      label: "Stage",
      width: 120,
      render: (row: any) => (
        <span className="px-2 py-1 rounded bg-slate-100 text-slate-600 text-xs font-medium border border-slate-200">
          {row.stage}
        </span>
      ),
    },
    {
      key: "age",
      label: "Age",
      width: 90,
      render: (row: any) => {
        let colorClass = "text-slate-600";
        if (row.severity === "critical") colorClass = "text-red-600 font-bold";
        else if (row.severity === "high")
          colorClass = "text-orange-600 font-medium";
        return (
          <div className={`flex items-center gap-1 ${colorClass}`}>
            {row.severity === "critical" && <AlertTriangle size={12} />}
            {row.age}
          </div>
        );
      },
    },
    { key: "reason", label: "Reason Code", width: 150 },
    { key: "impact", label: "Impact", width: 90 },
    {
      key: "action",
      label: "Rec. Action",
      width: 120,
      render: (row: any) => {
        let btnClass =
          "bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-100";
        if (row.action === "Reallocate")
          btnClass = "bg-red-50 text-red-700 border-red-100 hover:bg-red-100";

        return (
          <button
            className={`text-[10px] px-2 py-1 rounded border uppercase font-bold transition-colors ${btnClass}`}
          >
            {row.action}
          </button>
        );
      },
    },
    {
      key: "action_btn",
      label: "",
      width: 50,
      align: "center" as const,
      render: () => (
        <button className="text-slate-400 hover:text-indigo-600">
          <ArrowRight size={16} />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* 1. Header & Actions (Specific to Workbench) */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-slate-800">
            Operational Workbench
          </h2>
          <span className="text-xs text-slate-400 font-medium px-2 py-1 bg-slate-50 rounded border border-slate-200">
            Last updated: Just now
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-300 rounded text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
            <ExternalLink size={14} /> Open Grid
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-300 rounded text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
            <Download size={14} /> Export CSV
          </button>
        </div>
      </div>

      {/* 2. Exception Summary Blocks (Triage Bar) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
        {exceptionSummaryBlocks.map((metric, idx) => (
          <MetricCard
            key={idx}
            title={metric.title}
            value={metric.value}
            subText={metric.subtitle}
            trend={metric.trend.isPositive ? "up" : "down"}
            trendValue={metric.trend.value}
            iconColor={metric.iconColor}
          />
        ))}
      </div>

      {/* 3. Analytics Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Bottleneck Heatmap */}
        <div className="xl:col-span-2 bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-50 bg-white flex justify-between items-center">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-orange-500 block"></span>
              Bottleneck Matrix
            </h3>
          </div>
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500 uppercase font-bold sticky top-0">
                  <th className="py-3 px-4">Mill</th>
                  <th className="py-3 px-4 text-center">Allocated</th>
                  <th className="py-3 px-4 text-center">Assigned</th>
                  <th className="py-3 px-4 text-center">Gate In</th>
                  <th className="py-3 px-4 text-center">Loading</th>
                  <th className="py-3 px-4 text-center">Fulfilled</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {bottleneckHeatmapData.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-indigo-50/50 transition-colors cursor-pointer group"
                  >
                    <td className="py-4 px-4 font-semibold text-slate-700 border-r border-slate-50 bg-white group-hover:bg-transparent sticky left-0">
                      {row.mill}
                    </td>
                    {/* Cells */}
                    {[
                      "allocated",
                      "assigned",
                      "gate_in",
                      "loading",
                      "fulfilled",
                    ].map((key) => {
                      // @ts-ignore
                      const cell = row[key];
                      const count = cell.count;
                      const hasIssue = count > 0;
                      let bgClass = "bg-slate-50 text-slate-400"; // default empty
                      if (count > 10)
                        bgClass =
                          "bg-red-50 text-red-700 border border-red-100";
                      else if (count > 5)
                        bgClass =
                          "bg-orange-50 text-orange-700 border border-orange-100";
                      else if (count > 0)
                        bgClass =
                          "bg-yellow-50 text-yellow-700 border border-yellow-100";

                      return (
                        <td key={key} className="py-3 px-2 text-center">
                          {hasIssue ? (
                            <div
                              className={`mx-auto w-16 py-1 rounded-md flex flex-col items-center justify-center ${bgClass}`}
                            >
                              <span className="font-bold text-sm leading-none">
                                {count}
                              </span>
                              <span className="text-[10px] opacity-80 font-medium">
                                {cell.age} avg
                              </span>
                            </div>
                          ) : (
                            <div className="w-full text-center text-slate-300">
                              -
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Reasons & Actions */}
        <div className="bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-50 bg-white">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-slate-800 block"></span>
              Top Reason Codes
            </h3>
          </div>
          <div className="p-4 flex-1">
            <div className="space-y-4">
              {topExceptionReasons.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-colors group"
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-700">
                      {item.reason}
                    </span>
                    <span className="text-xs text-slate-400">
                      Recurring Issue
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-xs font-bold ${
                        item.trend.startsWith("+")
                          ? "text-red-500"
                          : "text-emerald-500"
                      }`}
                    >
                      {item.trend}
                    </span>
                    <span className="text-lg font-bold text-slate-800 bg-white px-2 rounded shadow-sm border border-slate-100 w-10 text-center">
                      {item.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Actionable Worklist */}
      <div className="bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden flex flex-col min-h-[400px]">
        <div className="px-6 py-4 border-b border-slate-50 flex justify-between items-center bg-white sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-base font-bold text-slate-800 tracking-tight flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-red-500 block"></span>
              Actionable Items
            </h2>
            <div className="hidden md:flex items-center gap-2">
              <span className="px-2 py-1 rounded bg-red-50 text-red-700 text-xs font-bold border border-red-100">
                2 Critical
              </span>
              <span className="px-2 py-1 rounded bg-orange-50 text-orange-700 text-xs font-bold border border-orange-100">
                1 High
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded text-xs font-bold hover:bg-indigo-100 transition-colors uppercase tracking-wide">
              Reallocate Selected
            </button>
            <button className="px-3 py-1.5 bg-slate-50 text-slate-600 border border-slate-200 rounded text-xs font-bold hover:bg-slate-100 transition-colors uppercase tracking-wide">
              Escalate
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-visible">
          <StickyTable
            columns={worklistColumns}
            data={exceptionsWorklistData}
            height={500}
            headerBgColor="#F8FAFC"
          />
        </div>
      </div>
    </div>
  );
};
