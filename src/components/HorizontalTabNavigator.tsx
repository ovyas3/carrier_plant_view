import React from "react";
import { clsx } from "clsx";

export interface TabItem {
  key: string;
  label: string;
  count?: number;
}

interface HorizontalTabNavigatorProps {
  tabs: TabItem[];
  activeTab: string;
  onTabClick: (key: string) => void;
  activeColor?: string;
  className?: string;
}

export const HorizontalTabNavigator: React.FC<HorizontalTabNavigatorProps> = ({
  tabs,
  activeTab,
  onTabClick,
  activeColor = "#2c2f5a",
  className,
}) => {
  return (
    <div
      className={clsx(
        "flex items-center gap-6 border-b border-slate-200",
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => onTabClick(tab.key)}
            className={clsx(
              "relative pb-3 pt-2 text-sm font-medium transition-colors flex items-center gap-2",
              isActive
                ? "text-slate-900"
                : "text-slate-500 hover:text-slate-700"
            )}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span
                className={clsx(
                  "px-2 py-0.5 rounded-full text-xs",
                  isActive
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600"
                )}
              >
                {tab.count}
              </span>
            )}
            {isActive && (
              <div
                className="absolute bottom-0 left-0 w-full h-[2px] rounded-t-sm"
                style={{ backgroundColor: activeColor }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
