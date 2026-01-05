"use client";

import React, { useState } from "react";
import { X, Filter } from "lucide-react";
import { MultiSelect, SingleSelect } from "@instavans/uimodules";
import {
  ZONE_OPTIONS,
  ZONE_STATE_MAP,
  MILL_OPTIONS,
  MILL_HIERARCHY,
  ALL_STATES,
  SHIPPER_OPTIONS,
  SHIP_TO_PARTY_OPTIONS,
} from "@/lib/filterConstants";

export interface GlobalFilterState {
  zones: string[];
  mills: string[];
  materials: string[];
  states: string[];
  shippers: string[]; // Renamed from carriers
  shipToParty: string | null;
}

interface GlobalFiltersProps {
  filters: GlobalFilterState;
  onChange: (filters: GlobalFilterState) => void;
  className?: string;
}

export const GlobalFilters: React.FC<GlobalFiltersProps> = ({
  filters,
  onChange,
  className,
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Debug logging
  console.log(
    "GlobalFilters Rendered. Sidebar Open:",
    isSidebarOpen,
    "Filters:",
    filters
  );

  // Zone Logic
  const handleZoneChange = (values: string[]) => {
    let newStates = filters.states;
    if (values.length > 0) {
      const validStates = values.flatMap((z) => ZONE_STATE_MAP[z] || []);
      // Only keep states that are valid for selected zones
      newStates = filters.states.filter((s) => validStates.includes(s));
    }
    onChange({ ...filters, zones: values, states: newStates });
  };

  // Mill Logic
  const toggleMill = (mill: string) => {
    console.log("Toggle Mill:", mill);
    let newMills = [...filters.mills];
    if (newMills.includes(mill)) {
      newMills = newMills.filter((m) => m !== mill);
    } else {
      newMills.push(mill);
    }

    // Getting valid materials for new mills
    const validMaterials = newMills.flatMap((m) => MILL_HIERARCHY[m] || []);
    const newMaterials = filters.materials.filter((mat) =>
      validMaterials.includes(mat)
    );

    onChange({ ...filters, mills: newMills, materials: newMaterials });
  };

  const clearMills = () => {
    onChange({ ...filters, mills: [], materials: [] });
  };

  // Material Logic
  const availableMaterials = filters.mills.flatMap(
    (mill) => MILL_HIERARCHY[mill] || []
  );

  const toggleMaterial = (material: string) => {
    let newMaterials = [...filters.materials];
    if (newMaterials.includes(material)) {
      newMaterials = newMaterials.filter((m) => m !== material);
    } else {
      newMaterials.push(material);
    }
    onChange({ ...filters, materials: newMaterials });
  };

  const clearMaterials = () => {
    onChange({ ...filters, materials: [] });
  };

  // Sidebar Handlers
  const handleStateChange = (values: string[]) => {
    onChange({ ...filters, states: values });
  };

  const handleShipperChange = (values: string[]) => {
    onChange({ ...filters, shippers: values });
  };

  const handleShipToPartyChange = (option: any) => {
    onChange({ ...filters, shipToParty: option ? option.value : null });
  };

  // Determine available states based on selected zones
  const availableStatesList =
    filters.zones.length === 0
      ? ALL_STATES
      : filters.zones.flatMap((zone) => ZONE_STATE_MAP[zone] || []).sort();

  const activeFiltersCount =
    filters.zones.length +
    filters.states.length +
    filters.shippers.length +
    (filters.shipToParty ? 1 : 0);

  return (
    <>
      <div
        className={`bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${className}`}
      >
        {/* Left Side: Pills (Mill & Material ONLY now) */}
        <div className="flex-1 flex flex-col gap-3">
          {/* Mill Level */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider w-16">
              Mill:
            </span>
            <div className="flex flex-wrap gap-2 items-center">
              {MILL_OPTIONS.map((mill) => {
                const isSelected = filters.mills.includes(mill);
                return (
                  <button
                    key={mill}
                    onClick={() => toggleMill(mill)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border cursor-pointer ${
                      isSelected
                        ? "bg-slate-800 text-white border-slate-800"
                        : "bg-white text-slate-600 border-slate-300 hover:border-slate-400 hover:bg-slate-50"
                    }`}
                  >
                    {mill}
                  </button>
                );
              })}
              {filters.mills.length > 0 && (
                <button
                  onClick={clearMills}
                  className="ml-2 text-[10px] text-red-500 hover:text-red-700 font-medium flex items-center gap-0.5 cursor-pointer"
                >
                  <X size={12} /> Clear
                </button>
              )}
            </div>
          </div>

          {/* Material Level (Conditional) */}
          {filters.mills.length > 0 && (
            <div className="flex items-center gap-3 flex-wrap animate-in fade-in slide-in-from-top-1 duration-200">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider w-16">
                Material:
              </span>
              <div className="flex flex-wrap gap-2 items-center">
                {availableMaterials.length > 0 ? (
                  availableMaterials.map((mat) => {
                    const isSelected = filters.materials.includes(mat);
                    return (
                      <button
                        key={mat}
                        onClick={() => toggleMaterial(mat)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border cursor-pointer ${
                          isSelected
                            ? "bg-indigo-600 text-white border-indigo-600"
                            : "bg-indigo-50 text-indigo-700 border-indigo-100 hover:border-indigo-300 hover:bg-indigo-100"
                        }`}
                      >
                        {mat}
                      </button>
                    );
                  })
                ) : (
                  <span className="text-xs text-slate-400 italic">
                    No materials found
                  </span>
                )}
                {filters.materials.length > 0 && (
                  <button
                    onClick={clearMaterials}
                    className="ml-2 text-[10px] text-red-500 hover:text-red-700 font-medium flex items-center gap-0.5 cursor-pointer"
                  >
                    <X size={12} /> Clear
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Filter Button */}
        <div className="flex items-center">
          <button
            onClick={() => {
              console.log("Opening Sidebar");
              setIsSidebarOpen(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 text-slate-700 font-medium transition-colors cursor-pointer active:scale-95 transform"
          >
            <Filter size={16} />
            <span>More Filters</span>
            {activeFiltersCount > 0 && (
              <span className="ml-1 bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Right Sidebar */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-[9999] flex justify-end">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity cursor-pointer"
            onClick={() => setIsSidebarOpen(false)}
          />

          {/* Sidebar Panel */}
          <div className="relative w-80 h-full bg-white shadow-2xl p-6 overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-bold text-slate-800">Filters</h2>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6">
              {/* Zone Filter (Moved here) */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Zone
                </label>
                <MultiSelect
                  options={ZONE_OPTIONS.map((z) => ({
                    id: z,
                    label: z,
                    value: z,
                    selected: filters.zones.includes(z),
                  }))}
                  onChange={(newOptions: any[]) => {
                    const selectedValues = newOptions
                      .filter((o: any) => o.selected)
                      .map((o: any) => o.value);
                    handleZoneChange(selectedValues);
                  }}
                  label="Select Zone"
                />
              </div>

              {/* Ship to Party */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Ship to Party
                </label>
                <SingleSelect
                  options={SHIP_TO_PARTY_OPTIONS}
                  // @ts-ignore
                  value={
                    SHIP_TO_PARTY_OPTIONS.find(
                      (op) => op.value === filters.shipToParty
                    ) || null
                  }
                  onChange={handleShipToPartyChange}
                  label="Select Customer..."
                  isSearchable={true}
                />
              </div>

              {/* State Filter (Filtered by Zone) */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  State
                </label>
                <MultiSelect
                  options={availableStatesList.map((st) => ({
                    id: st,
                    label: st,
                    value: st,
                    selected: filters.states.includes(st),
                  }))}
                  onChange={(newOptions: any[]) => {
                    const selectedValues = newOptions
                      .filter((o: any) => o.selected)
                      .map((o: any) => o.value);
                    handleStateChange(selectedValues);
                  }}
                  label="Select State"
                />
              </div>

              {/* Shipper Filter (Renamed from Carrier) */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Shipper
                </label>
                <MultiSelect
                  options={SHIPPER_OPTIONS.map((opt) => ({
                    id: opt.value,
                    label: opt.label,
                    value: opt.value,
                    selected: filters.shippers.includes(opt.value),
                  }))}
                  onChange={(newOptions: any[]) => {
                    const selectedValues = newOptions
                      .filter((o: any) => o.selected)
                      .map((o: any) => o.value);
                    handleShipperChange(selectedValues);
                  }}
                  label="Select Shipper"
                />
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-10 pt-6 border-t border-slate-100 flex gap-3">
              <button
                onClick={() => {
                  onChange({
                    ...filters,
                    zones: [],
                    states: [],
                    shippers: [],
                    shipToParty: null,
                  });
                  setIsSidebarOpen(false);
                }}
                className="flex-1 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 cursor-pointer"
              >
                Clear All
              </button>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="flex-1 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-md cursor-pointer"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
