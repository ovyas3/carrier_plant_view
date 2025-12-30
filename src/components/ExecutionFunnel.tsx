"use client";

import React from "react";
import { clsx } from "clsx";
import { Truck } from "lucide-react";

interface FunnelStage {
  id: string;
  label: string;
  count: number;
  capacity?: string;
  icon?: React.ReactNode;
  color?: string;
}

interface ExecutionFunnelProps {
  stages: FunnelStage[];
  className?: string;
  onStageClick?: (stageId: string) => void;
}

export const ExecutionFunnel: React.FC<ExecutionFunnelProps> = ({
  stages,
  className,
  onStageClick,
}) => {
  return (
    <div
      className={clsx(
        "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3",
        className
      )}
    >
      {stages.map((stage, index) => {
        return (
          <div
            key={stage.id}
            onClick={() => onStageClick && onStageClick(stage.id)}
            className={clsx(
              "relative rounded-xl p-4 flex flex-col items-center text-center transition-all duration-300 group cursor-pointer border",
              "bg-white hover:bg-white border-slate-100 hover:border-indigo-100 hover:shadow-md hover:-translate-y-0.5"
              /* Connectors/Pseudo elements for arrow effect could act here but simplified */
            )}
          >
            {/* Progress Bar Background hint */}
            <div className="absolute bottom-0 left-0 h-1 bg-slate-100 w-full rounded-b-xl overflow-hidden">
              <div className="h-full bg-[var(--color-primary)] opacity-20 group-hover:opacity-100 transition-all w-full origin-left transform scale-x-0 group-hover:scale-x-100 duration-500" />
            </div>

            <div
              className={clsx(
                "p-3 rounded-full mb-3 transition-colors duration-300 shadow-sm ring-4 ring-transparent group-hover:ring-indigo-50",
                "bg-slate-50 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white"
              )}
            >
              {stage.icon || <Truck size={20} />}
            </div>

            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 group-hover:text-indigo-600 transition-colors">
              {stage.label}
            </h4>

            <div className="text-2xl font-black text-slate-800 group-hover:text-indigo-900 transition-colors">
              {stage.count}
            </div>

            {stage.capacity && (
              <div className="text-xs font-medium text-slate-400 mt-1 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                {stage.capacity} MT
              </div>
            )}

            {/* Custom Arrow for flow */}
            {index < stages.length - 1 && (
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-slate-200 hidden lg:block">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
