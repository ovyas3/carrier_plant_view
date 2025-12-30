export const ZONE_OPTIONS = ["Center", "East", "North", "South", "West"];

// Comprehensive mapping of Indian States to Zones
export const ZONE_STATE_MAP: Record<string, string[]> = {
  'North': [
    'Jammu & Kashmir', 'Himachal Pradesh', 'Punjab', 'Chandigarh', 
    'Uttarakhand', 'Haryana', 'Delhi', 'Uttar Pradesh', 'Rajasthan'
  ],
  'South': [
    'Andhra Pradesh', 'Karnataka', 'Kerala', 'Tamil Nadu', 
    'Telangana', 'Lakshadweep', 'Puducherry'
  ],
  'East': [
    'Bihar', 'Jharkhand', 'Odisha', 'West Bengal', 
    'Andaman & Nicobar Islands', 'Sikkim', 'Assam', 'Meghalaya', 
    'Manipur', 'Mizoram', 'Nagaland', 'Tripura', 'Arunachal Pradesh'
  ],
  'West': [
    'Gujarat', 'Maharashtra', 'Goa', 'Dadra & Nagar Haveli', 'Daman & Diu'
  ],
  'Center': [
    'Madhya Pradesh', 'Chhattisgarh'
  ]
};

// Flattened list of all states for default display
export const ALL_STATES = Object.values(ZONE_STATE_MAP).flat().sort();

// export const MILL_HIERARCHY: Record<string, string[]> = {
//   'Plate': ['Structural Plate', 'Boiler Quality', 'High Tensile'],
//   'CRM': ['CR Coil', 'CR Sheet', 'Galvanized'],
//   'HRM': ['HR Coil', 'HR Sheet', 'Chequered'],
//   'Billet': ['Mild Steel', 'Carbon Steel', 'Alloy']
// };

export const MILL_HIERARCHY: Record<string, string[]> = {
  'Plate Mill': [
    'Plate',
    'Coil'
  ],
  'Rail Mill': [
    'Long Rail',
    'Rail Mill (Rail)',
    'Rail Mill (Structure)',
    'Sheet Pile'
  ],
  'Semis': [
    'Billet',
    'Round',
    'Slab',
    'Beam Blank'
  ],
  'SPM': [
    'Structure'
  ],
};


export const MILL_OPTIONS = Object.keys(MILL_HIERARCHY);

export const CARRIER_OPTIONS = [
  { label: "SHRI SHRI BALAJEE ROADLINES", value: "SHRI SHRI BALAJEE ROADLINES" },
  { label: "SHRI KRISHNA LOGISTICS", value: "SHRI KRISHNA LOGISTICS" },
  { label: "Vishul Global Pvt Ltd", value: "Vishul Global Pvt Ltd" },
  { label: "CJ DARCL LOGISTICS LTD.", value: "CJ DARCL LOGISTICS LTD." },
  { label: "GANESH ROADLINES PVT LTD.", value: "GANESH ROADLINES PVT LTD." },
  { label: "KATARIA CARRIERS", value: "KATARIA CARRIERS" },
  { label: "O2 LOGISTICS", value: "O2 LOGISTICS" },
  { label: "EFC Logistics India Pvt Ltd", value: "EFC Logistics India Pvt Ltd" },
  { label: "EXIM LOGISTICS PVT. LTD.", value: "EXIM LOGISTICS PVT. LTD." },
  { label: "RV LOGISTICS", value: "RV LOGISTICS" },
  { label: "Tirupati Transport Corp.", value: "Tirupati Transport Corp." },
  { label: "UNION ROADWAYS LTD", value: "UNION ROADWAYS LTD" },
  { label: "Super Sonic Logistics Pvt. Ltd", value: "Super Sonic Logistics Pvt. Ltd" },
  { label: "Kataria Transport & CO.", value: "Kataria Transport & CO." },
  { label: "ASHOK ROAD LINES", value: "ASHOK ROAD LINES" },
  { label: "ARORA TRANSPORT CORPORATION", value: "ARORA TRANSPORT CORPORATION" },
  { label: "SAIZAR ENTERPRISE PVT LTD", value: "SAIZAR ENTERPRISE PVT LTD" },
  { label: "KM TRANS LOGISTICS PVT LTD", value: "KM TRANS LOGISTICS PVT LTD" },
  { label: "M/S Sagar Infralogistics pvt ltd", value: "M/S Sagar Infralogistics pvt ltd" },
  { label: "HARIOM LOGISTICS", value: "HARIOM LOGISTICS" },
  { label: "VAISHNAVI LOGISTICS", value: "VAISHNAVI LOGISTICS" },
  { label: "Khaitan Logistics Pvt Ltd", value: "Khaitan Logistics Pvt Ltd" },
  { label: "SHREE JAGANNATH CARRIERS PVT. LTD.", value: "SHREE JAGANNATH CARRIERS PVT. LTD." }
];

export const SHIP_TO_PARTY_OPTIONS = [
  { _id: "sp1", name: "34805 - PROFILE ENGINEERS", value: "34805 - PROFILE ENGINEERS" },
  { _id: "sp2", name: "13562 - P & R INFRA PROJECTS LIMITED", value: "13562 - P & R INFRA PROJECTS LIMITED" },
  { _id: "sp3", name: "48302 - GLOBAL STEEL STRUCTURES PRIVAT", value: "48302 - GLOBAL STEEL STRUCTURES PRIVAT" },
  { _id: "sp4", name: "40635 - ZETWERK MANUFACTURING BUSINESSES", value: "40635 - ZETWERK MANUFACTURING BUSINESSES" },
  { _id: "sp5", name: "11773 - BHARAT INDUSTRIAL WORKS (BHILAI) P.", value: "11773 - BHARAT INDUSTRIAL WORKS (BHILAI) P." },
  { _id: "sp6", name: "49913 - TITAGARH RAIL SYSTEMS LIMITED", value: "49913 - TITAGARH RAIL SYSTEMS LIMITED" },
  { _id: "sp7", name: "27477 - ROYAL INFRACONSTRU LTD. (FABRICATIO", value: "27477 - ROYAL INFRACONSTRU LTD. (FABRICATIO" },
  { _id: "sp8", name: "19657 - SRM ENTERPRISES", value: "19657 - SRM ENTERPRISES" },
  { _id: "sp9", name: "603678 - SKM IMPEX ( DIVISION OF SKM ST", value: "603678 - SKM IMPEX ( DIVISION OF SKM ST" },
  { _id: "sp10", name: "44349 - SAURABH KUMAR & BROTHERS", value: "44349 - SAURABH KUMAR & BROTHERS" },
  { _id: "sp11", name: "15393 - JSW SEVERFIELD STRUCTURES LTD,BELLARY,", value: "15393 - JSW SEVERFIELD STRUCTURES LTD,BELLARY," },
  { _id: "sp12", name: "47365 - JINDAL PANTHER CEMENT PRIVATE", value: "47365 - JINDAL PANTHER CEMENT PRIVATE" },
  { _id: "sp13", name: "39521 - FABEX STEEL STRUCTURES PVT LTD", value: "39521 - FABEX STEEL STRUCTURES PVT LTD" },
  { _id: "sp14", name: "36339 - VALMONT STRUCTURES PVT LTD", value: "36339 - VALMONT STRUCTURES PVT LTD" },
  { _id: "sp15", name: "46775 - SMITH STRUCTURES (INDIA) PRIVA", value: "46775 - SMITH STRUCTURES (INDIA) PRIVA" },
  { _id: "sp16", name: "43804 - SHREE BALAJI STEEL ENTERPRISES PRIV", value: "43804 - SHREE BALAJI STEEL ENTERPRISES PRIV" },
  { _id: "sp17", name: "21339 - SOMANI ISPAT PVT LTD", value: "21339 - SOMANI ISPAT PVT LTD" },
  { _id: "sp18", name: "612569 - AMOL STEEL CORPORATION", value: "612569 - AMOL STEEL CORPORATION" },
  { _id: "sp19", name: "16859 - KALPATARU POWER TRANSMISSION LTD.", value: "16859 - KALPATARU POWER TRANSMISSION LTD." },
  { _id: "sp20", name: "11859 - ISPAT SANGRAH (INDIA)", value: "11859 - ISPAT SANGRAH (INDIA)" },
  { _id: "sp21", name: "21052 - AMBABHAVANI FAB ENGINEERING WORKS L", value: "21052 - AMBABHAVANI FAB ENGINEERING WORKS L" },
  { _id: "sp22", name: "23469 - APEX BUILDSYS LTD", value: "23469 - APEX BUILDSYS LTD" },
  { _id: "sp23", name: "612608 - SENBO ENGINEERING LTD", value: "612608 - SENBO ENGINEERING LTD" }
];
