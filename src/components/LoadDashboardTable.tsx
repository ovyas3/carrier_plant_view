"use client";

import React from "react";
import { TableWithStickyColumns } from "@instavans/uimodules";
import { loadDashboardData } from "@/lib/mockData";

export function LoadDashboardTable() {
  const columns = [
    {
      key: "loadDetails",
      label: "Load",
      width: 150,
      render: (row: any) => (
        <div className="flex flex-col">
          <span className="font-bold text-slate-800">{row.id}</span>
          <span className="text-xs text-slate-500 font-semibold">
            {row.product}
          </span>
        </div>
      ),
    },
    {
      key: "customer",
      label: "Customer Details",
      width: 250,
      render: (row: any) => (
        <div className="flex flex-col">
          <span className="font-semibold text-slate-800 text-xs">
            {row.customer}
          </span>
          <span className="text-[10px] text-slate-500">{row.location}</span>
        </div>
      ),
    },
    {
      key: "allocated",
      label: "Allocated (MT)",
      width: 100,
      align: "center" as const,
      render: (row: any) => (
        <div className="flex flex-col items-center gap-1">
          <span className="font-bold text-slate-800">{row.allocated}</span>
          {parseFloat(row.accepted) === 0 && (
            <button className="bg-[#9c27b0] text-white text-[10px] font-bold px-4 py-1 rounded hover:bg-[#7b1fa2] transition-colors uppercase">
              Accept
            </button>
          )}
        </div>
      ),
    },
    {
      key: "accepted",
      label: "Accepted (MT)",
      width: 100,
      align: "center" as const,
      render: (row: any) => {
        const val = parseFloat(row.accepted);
        if (val > 0) {
          return (
            <div className="flex flex-col items-center gap-1">
              <span className="font-bold text-slate-800">{row.accepted}</span>
              <button className="bg-[#4caf50] text-white text-[10px] font-bold px-4 py-1 rounded hover:bg-[#388e3c] transition-colors uppercase">
                Assign
              </button>
            </div>
          );
        }
        return <span className="text-slate-400 font-medium">0</span>;
      },
    },
    {
      key: "assigned",
      label: "Assigned (MT)",
      width: 100,
      align: "center" as const,
      render: (row: any) => (
        <span className="text-slate-400 font-medium">{row.assigned}</span>
      ),
    },
    {
      key: "dates",
      label: "LOAD_DASHBOARD.plantDate",
      width: 180,
      render: (row: any) => (
        <span className="text-xs text-slate-600 font-medium">
          {row.plantDate}
        </span>
      ),
    },
    {
      key: "planned",
      label: "Uploaded Date\nPlanned Date",
      width: 180,
      render: (row: any) => (
        <div className="flex flex-col text-xs text-slate-500">
          <span>{row.uploadedDate}</span>
          <span>{row.plannedDate}</span>
        </div>
      ),
    },
    {
      key: "shipper",
      label: "Shipper",
      width: 250,
      render: (row: any) => (
        <span className="text-[10px] font-semibold text-slate-600 uppercase">
          {row.shipper}
        </span>
      ),
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-800">Load Dashboard</h2>
      </div>
      <TableWithStickyColumns columns={columns} data={loadDashboardData} />
    </div>
  );
}
