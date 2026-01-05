import {
  Truck,
  CheckCircle2,
  UserCheck,
  Warehouse,
  Factory,
  CheckCheck,
  LucideIcon,
  AlertTriangle,
  Clock,
  XCircle,
} from "lucide-react";
import React from "react";

// Execution-focused metrics
export const summaryMetrics = [
  {
    title: "Total Demand (MT)",
    value: "25,000",
    // subtitle: "450 Lines",
    // trend: { value: "+5% vs yest", isPositive: true },
  },
  {
    title: "Allocated to Carriers (MT)",
    value: "22,500",
    // subtitle: "90% Coverage",
    // trend: { value: "On Track", isPositive: true },
    iconColor: "#4CAF50",
  },
  {
    title: "Processing (MT)",
    value: "8,500",
    // subtitle: "180 Vehicles",
    // trend: { value: "+12%", isPositive: true },
    iconColor: "#3B82F6",
  },
  {
    title: "Gate Out (MT)",
    value: "2,250",
    // subtitle: "45 Trucks Completed",
    // trend: { value: "+8%", isPositive: true },
    iconColor: "#10B981",
  },
];

// Contextual Dimensions
// export const dimensionMetrics = [
//   { title: "Mills", value: "4", subText: "Active Sites" },
//   { title: "States", value: "8", subText: "Destinations" },
//   { title: "Materials", value: "11", subText: "Types" },
//   { title: "Transporters", value: "23", subText: "Partners" },
// ];

// Dual-Metric Funnel Data
export const funnelStages = [
  // For 'allocated' and 'accepted', Truck Count is unknown at this stage
  {
    id: "allocated",
    label: "Allocated",
    count: undefined,
    capacity: "22,500 MT",
    icon: undefined,
  },
  {
    id: "accepted",
    label: "Carriers Accepted",
    count: undefined,
    capacity: "20,000 MT",
  },
  {
    id: "assigned",
    label: "Vehicles Assigned",
    count: "350 Trucks",
    capacity: "17,500 MT",
  },
  {
    id: "gate_in",
    label: "Gate In",
    count: "120 Trucks",
    capacity: "6,000 MT",
  },
  {
    id: "mill_in",
    label: "Loading",
    count: "80 Trucks",
    capacity: "4,000 MT",
  },
  {
    id: "inv",
    label: "Invoicing",
    count: "70 Trucks",
    capacity: "3,500 MT",
  },
  {
    id: "fulfilled",
    label: "Gate Out",
    count: "45 Trucks",
    capacity: "2,250 MT",
  },
];

// Carrier-specific Funnel Data (Simplified)
export const carrierFunnelStages = [
  {
    id: "allocated",
    label: "Allocated",
    count: undefined,
    capacity: "22,500 MT",
    icon: undefined,
  },
  {
    id: "accepted",
    label: "Accepted",
    count: undefined,
    capacity: "20,000 MT",
  },
  {
    id: "assigned",
    label: "Assigned",
    count: "350 Trucks",
    capacity: "17,500 MT",
  },
  {
    id: "gate_in",
    label: "Gate In",
    count: "120 Trucks",
    capacity: "6,000 MT",
  },
  {
    id: "fulfilled",
    label: "Gate Out",
    count: "45 Trucks",
    capacity: "2,250 MT",
  },
];

// Grouped Funnel Data (Mocked Aggregates)
export interface GroupedFunnelRow {
  groupName: string;
  stages: Array<{
    id: string;
    label: string;
    count?: string;
    capacity: string;
    isLagging?: boolean; // For visual cues if needed
  }>;
}

export const funnelByMill: GroupedFunnelRow[] = [
  {
    groupName: "PLATE MILL",
    stages: [
      {
        id: "allocated",
        label: "Allocated",
        count: undefined,
        capacity: "10,000 MT",
      },
      {
        id: "accepted",
        label: "Accepted",
        count: undefined,
        capacity: "9,500 MT",
      },
      { id: "assigned", label: "Assigned", count: "180", capacity: "9,000 MT" },
      { id: "gate_in", label: "Gate In", count: "80", capacity: "4,000 MT" },
      { id: "mill_in", label: "Loading", count: "60", capacity: "3,000 MT" },
      { id: "inv", label: "Invoicing", count: "50", capacity: "2,500 MT" },
      { id: "fulfilled", label: "Gate Out", count: "45", capacity: "2,250 MT" },
    ],
  },
  {
    groupName: "BAR MILL",
    stages: [
      {
        id: "allocated",
        label: "Allocated",
        count: undefined,
        capacity: "8,000 MT",
      },
      {
        id: "accepted",
        label: "Accepted",
        count: undefined,
        capacity: "7,500 MT",
      },
      { id: "assigned", label: "Assigned", count: "150", capacity: "7,000 MT" },
      { id: "gate_in", label: "Gate In", count: "60", capacity: "3,000 MT" },
      { id: "mill_in", label: "Loading", count: "40", capacity: "2,000 MT" },
      { id: "inv", label: "Invoicing", count: "30", capacity: "1,500 MT" },
      { id: "fulfilled", label: "Gate Out", count: "25", capacity: "1,250 MT" },
    ],
  },
  {
    groupName: "HSM",
    stages: [
      {
        id: "allocated",
        label: "Allocated",
        count: undefined,
        capacity: "12,000 MT",
      },
      {
        id: "accepted",
        label: "Accepted",
        count: undefined,
        capacity: "11,000 MT",
      },
      {
        id: "assigned",
        label: "Assigned",
        count: "200",
        capacity: "10,000 MT",
      },
      { id: "gate_in", label: "Gate In", count: "90", capacity: "4,500 MT" },
      { id: "mill_in", label: "Loading", count: "70", capacity: "3,500 MT" },
      { id: "inv", label: "Invoicing", count: "60", capacity: "3,000 MT" },
      { id: "fulfilled", label: "Gate Out", count: "50", capacity: "2,500 MT" },
    ],
  },
  {
    groupName: "CRM",
    stages: [
      {
        id: "allocated",
        label: "Allocated",
        count: undefined,
        capacity: "5,000 MT",
      },
      {
        id: "accepted",
        label: "Accepted",
        count: undefined,
        capacity: "4,800 MT",
      },
      { id: "assigned", label: "Assigned", count: "80", capacity: "4,000 MT" },
      { id: "gate_in", label: "Gate In", count: "30", capacity: "1,500 MT" },
      { id: "mill_in", label: "Loading", count: "20", capacity: "1,000 MT" },
      { id: "inv", label: "Invoicing", count: "15", capacity: "750 MT" },
      { id: "fulfilled", label: "Gate Out", count: "10", capacity: "500 MT" },
    ],
  },
  {
    groupName: "SEMIS",
    stages: [
      {
        id: "allocated",
        label: "Allocated",
        count: undefined,
        capacity: "4,000 MT",
      },
      {
        id: "accepted",
        label: "Accepted",
        count: undefined,
        capacity: "3,500 MT",
      },
      { id: "assigned", label: "Assigned", count: "60", capacity: "3,000 MT" },
      { id: "gate_in", label: "Gate In", count: "10", capacity: "500 MT" },
      { id: "mill_in", label: "Loading", count: "5", capacity: "250 MT" },
      { id: "inv", label: "Invoicing", count: "5", capacity: "250 MT" },
      { id: "fulfilled", label: "Gate Out", count: "5", capacity: "250 MT" },
    ],
  },
];

export const funnelByProduct: GroupedFunnelRow[] = [
  {
    groupName: "PLATES",
    stages: [
      {
        id: "allocated",
        label: "Allocated",
        count: undefined,
        capacity: "7,000 MT",
      },
      {
        id: "accepted",
        label: "Accepted",
        count: undefined,
        capacity: "6,500 MT",
      },
      { id: "assigned", label: "Assigned", count: "140", capacity: "6,000 MT" },
      { id: "gate_in", label: "Gate In", count: "50", capacity: "2,500 MT" },
      { id: "mill_in", label: "Loading", count: "35", capacity: "1,750 MT" },
      { id: "inv", label: "Invoicing", count: "30", capacity: "1,500 MT" },
      { id: "fulfilled", label: "Gate Out", count: "25", capacity: "1,250 MT" },
    ],
  },
  {
    groupName: "TMT",
    stages: [
      {
        id: "allocated",
        label: "Allocated",
        count: undefined,
        capacity: "8,000 MT",
      },
      {
        id: "accepted",
        label: "Accepted",
        count: undefined,
        capacity: "7,500 MT",
      },
      { id: "assigned", label: "Assigned", count: "150", capacity: "7,000 MT" },
      { id: "gate_in", label: "Gate In", count: "60", capacity: "3,000 MT" },
      { id: "mill_in", label: "Loading", count: "40", capacity: "2,000 MT" },
      { id: "inv", label: "Invoicing", count: "30", capacity: "1,500 MT" },
      { id: "fulfilled", label: "Gate Out", count: "25", capacity: "1,250 MT" },
    ],
  },
  {
    groupName: "HR COILS",
    stages: [
      {
        id: "allocated",
        label: "Allocated",
        count: undefined,
        capacity: "6,000 MT",
      },
      {
        id: "accepted",
        label: "Accepted",
        count: undefined,
        capacity: "5,500 MT",
      },
      { id: "assigned", label: "Assigned", count: "100", capacity: "5,000 MT" },
      { id: "gate_in", label: "Gate In", count: "40", capacity: "2,000 MT" },
      { id: "mill_in", label: "Loading", count: "30", capacity: "1,500 MT" },
      { id: "inv", label: "Invoicing", count: "25", capacity: "1,250 MT" },
      { id: "fulfilled", label: "Gate Out", count: "20", capacity: "1,000 MT" },
    ],
  },
];

export const funnelByZone: GroupedFunnelRow[] = [
  {
    groupName: "North",
    stages: [
      {
        id: "allocated",
        label: "Allocated",
        count: undefined,
        capacity: "10,000 MT",
      },
      {
        id: "accepted",
        label: "Accepted",
        count: undefined,
        capacity: "9,500 MT",
      },
      { id: "assigned", label: "Assigned", count: "180", capacity: "9,000 MT" },
      { id: "gate_in", label: "Gate In", count: "80", capacity: "4,000 MT" },
      { id: "mill_in", label: "Loading", count: "60", capacity: "3,000 MT" },
      { id: "inv", label: "Invoicing", count: "30", capacity: "1,500 MT" },
      { id: "fulfilled", label: "Gate Out", count: "30", capacity: "1,500 MT" },
    ],
  },
  {
    groupName: "West",
    stages: [
      {
        id: "allocated",
        label: "Allocated",
        count: undefined,
        capacity: "7,500 MT",
      },
      {
        id: "accepted",
        label: "Accepted",
        count: undefined,
        capacity: "6,000 MT",
      },
      { id: "assigned", label: "Assigned", count: "100", capacity: "5,000 MT" },
      { id: "gate_in", label: "Gate In", count: "30", capacity: "1,500 MT" },
      { id: "mill_in", label: "Loading", count: "15", capacity: "750 MT" },
      { id: "inv", label: "Invoicing", count: "10", capacity: "500 MT" },
      { id: "fulfilled", label: "Gate Out", count: "10", capacity: "500 MT" },
    ],
  },
];

// Top Drivers Data
export const topDrivers = [
  {
    category: "Top Mill",
    name: "Plate Mill",
    volume: "8,500 MT",
    percentage: "34%",
  },
  {
    category: "Top State",
    name: "Maharashtra",
    volume: "6,200 MT",
    percentage: "25%",
  },
  {
    category: "Top Material",
    name: "Rail Mill (Rail)",
    volume: "10,000 MT",
    percentage: "40%",
  },
  {
    category: "Top Transporter",
    name: "SHRI KRISHNA LOGISTICS",
    volume: "5,000 MT",
    percentage: "20%",
  },
];

// Vehicle Mix Data
export const vehicleMix = [
  { type: "Type A", capacity: "22-25 MT", count: "120", volume: "2,640 MT" },
  { type: "Type B", capacity: "35-40 MT", count: "85", volume: "3,400 MT" },
  { type: "Type C", capacity: "45+ MT", count: "30", volume: "1,350 MT" },
];

// ----------------------------------------------------
// Workbench Specific Data
// ----------------------------------------------------

export const exceptionSummaryBlocks = [
  {
    title: "Pending Acceptance > 6h",
    value: "24 Lines",
    subtitle: "Allocation Lag",
    trend: { value: "+4", isPositive: false },
    iconColor: "#E53935", // Red
  },
  {
    title: "Assigned Cap. Shortfall",
    value: "18 Lines",
    subtitle: "Accepted > Assigned",
    trend: { value: "850 MT Gap", isPositive: false },
    iconColor: "#FB8C00", // Orange
  },
  {
    title: "Gate Congestion",
    value: "12 Trucks",
    subtitle: "Queue > 2h",
    trend: { value: "+3", isPositive: false },
    iconColor: "#FB8C00",
  },
  {
    title: "Mill Queue / Loading",
    value: "8 Trucks",
    subtitle: "Wait > Threshold",
    trend: { value: "Normal", isPositive: true },
    iconColor: "#FDD835", // Yellow
  },
  {
    title: "Fulfillment Delays",
    value: "5 Trucks",
    subtitle: "SLA Breach",
    trend: { value: "+2", isPositive: false },
    iconColor: "#E53935",
  },
];

export const bottleneckHeatmapData = [
  {
    id: 1,
    mill: "Plate Mill",
    allocated: { count: 15, age: "8h" },
    assigned: { count: 8, age: "4h" },
    gate_in: { count: 4, age: "2h" },
    loading: { count: 2, age: "1h" },
    fulfilled: { count: 0, age: "-" },
  },
  {
    id: 2,
    mill: "Rail Mill",
    allocated: { count: 5, age: "2h" },
    assigned: { count: 2, age: "1h" },
    gate_in: { count: 18, age: "5h" },
    loading: { count: 8, age: "3h" },
    fulfilled: { count: 1, age: "1h" },
  },
  {
    id: 3,
    mill: "Semis",
    allocated: { count: 0, age: "-" },
    assigned: { count: 0, age: "-" },
    gate_in: { count: 2, age: "1h" },
    loading: { count: 0, age: "-" },
    fulfilled: { count: 3, age: "6h" },
  },
  {
    id: 4,
    mill: "SPM",
    allocated: { count: 2, age: "3h" },
    assigned: { count: 1, age: "1h" },
    gate_in: { count: 0, age: "-" },
    loading: { count: 1, age: "2h" },
    fulfilled: { count: 0, age: "-" },
  },
];

export const topExceptionReasons = [
  { reason: "Vehicle Shortage", count: 45, trend: "+12%" },
  { reason: "Documentation Pending", count: 28, trend: "-5%" },
  { reason: "Gate Capacity Limit", count: 15, trend: "+2%" },
  { reason: "Driver Unresponsive", count: 12, trend: "+8%" },
  { reason: "System Glitch", count: 4, trend: "-1%" },
];

export const exceptionsWorklistData = [
  {
    id: 1,
    line: "LIN-10023",
    mill: "Plate Mill",
    state: "Maharashtra",
    transporter: "SHRI KRISHNA LOGISTICS",
    stage: "Allocated",
    age: "7h 15m",
    reason: "Vehicle Shortage",
    impact: "35 MT",
    action: "Reallocate",
    severity: "critical",
  },
  {
    id: 2,
    line: "LIN-10045",
    mill: "Rail Mill",
    state: "Gujarat",
    transporter: "CJ DARCL LOGISTICS LTD.",
    stage: "Gate In",
    age: "3h 30m",
    reason: "Gate Capacity Limit",
    impact: "22 MT",
    action: "Nudge",
    severity: "medium",
  },
  {
    id: 3,
    line: "LIN-10088",
    mill: "Semis",
    state: "Karnataka",
    transporter: "Safe Haulers",
    stage: "Assigned",
    age: "12h 10m",
    reason: "Driver Unresponsive",
    impact: "22 MT",
    action: "Create Ticket",
    severity: "critical",
  },
  {
    id: 4,
    line: "LIN-10112",
    mill: "SPM",
    state: "Delhi",
    transporter: "Tirupati Transport Corp.",
    stage: "Mill In",
    age: "1h 45m",
    reason: "Loading Delay",
    impact: "18 MT",
    action: "Nudge",
    severity: "low",
  },
  {
    id: 5,
    line: "LIN-10156",
    mill: "Plate Mill",
    state: "Odisha",
    transporter: "EXIM LOGISTICS",
    stage: "Accepted",
    age: "5h 20m",
    reason: "Doc Pending",
    impact: "40 MT",
    action: "Nudge",
    severity: "high",
  },
];

// Load Dashboard Data (Carrier View)
export const loadDashboardData = [
  {
    id: "LAHC0253814",
    product: "TMT",
    customer: "RVR PROJECTS PVT LTD",
    location: "NARSINGHPUR - Madhya Pradesh",
    allocated: "32",
    accepted: "0",
    assigned: "0",
    plantDate: "02-Jan-26 12:04 PM",
    uploadedDate: "02-Jan-26 12:04 PM",
    plannedDate: "02-Jan-26 12:04 PM",
    shipper: "JSPL Angul - PHASE II LOGISTICS PARKING AREA",
  },
  {
    id: "LAHC0253463",
    product: "TMT",
    customer: "SHIVAM CONDEV PRIVATE LIMITED",
    location: "SEHORE - Madhya Pradesh",
    allocated: "33.6",
    accepted: "33.6",
    assigned: "0",
    plantDate: "01-Jan-26 17:51 PM",
    uploadedDate: "01-Jan-26 17:51 PM",
    plannedDate: "01-Jan-26 17:51 PM",
    shipper: "JSPL Angul - PHASE II LOGISTICS PARKING AREA",
  },
  {
    id: "LAHC0253462",
    product: "TMT",
    customer: "ULTRATECH CEMENT LIMITED",
    location: "DHAR - Madhya Pradesh",
    allocated: "32.8",
    accepted: "32.8",
    assigned: "0",
    plantDate: "01-Jan-26 17:51 PM",
    uploadedDate: "01-Jan-26 17:51 PM",
    plannedDate: "01-Jan-26 17:51 PM",
    shipper: "JSPL Angul - PHASE II LOGISTICS PARKING AREA",
  },
  {
    id: "LAHC0252604",
    product: "TMT",
    customer: "RVR PROJECTS PVT LTD",
    location: "NARSINGHPUR - Madhya Pradesh",
    allocated: "32",
    accepted: "0",
    assigned: "0",
    plantDate: "30-Dec-25 16:54 PM",
    uploadedDate: "30-Dec-25 16:54 PM",
    plannedDate: "30-Dec-25 16:54 PM",
    shipper: "JSPL Angul - PHASE II LOGISTICS PARKING AREA",
  },
  {
    id: "LAHC0251946",
    product: "COIL",
    customer: "LGB STEEL PRIVATE LIMITED",
    location: "DHAR - Lebad",
    allocated: "85",
    accepted: "0",
    assigned: "0",
    plantDate: "28-Dec-25 21:28 PM",
    uploadedDate: "28-Dec-25 21:28 PM",
    plannedDate: "28-Dec-25 21:28 PM",
    shipper: "JSPL Angul - PHASE II LOGISTICS PARKING AREA",
  },
  {
    id: "LAHC0251455",
    product: "TMT",
    customer: "GOEL CONSTRUCTION COMPANY LIMI",
    location: "SINGRAULI - Madhya Pradesh",
    allocated: "40",
    accepted: "0",
    assigned: "0",
    plantDate: "27-Dec-25 16:53 PM",
    uploadedDate: "27-Dec-25 16:53 PM",
    plannedDate: "27-Dec-25 16:53 PM",
    shipper: "JSPL Angul - PHASE II LOGISTICS PARKING AREA",
  },
];
