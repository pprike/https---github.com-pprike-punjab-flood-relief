// Mock data for Punjab tehsils flood severity levels
export const tehsilSeverity: { [key: string]: string } = {
  // High severity (red) - severely affected areas
  'Dasua': 'high',
  'Dera Baba Nanak': 'high',
  'Gurdaspur': 'high',
  'Batala': 'high',
  'Dhar Kalan': 'high',
  'Abohar': 'high',
  'Firozpur': 'high', 
  'Phagwara': 'high',
  // Added for more high-severity examples
  
  // Medium severity (yellow) - moderately affected areas
  'Nihal Singhwala': 'medium',
  'Bhulath': 'medium',
  'Sunam': 'medium',
  'Fazilka': 'medium',
  'Muktsar': 'medium',
  'Faridkot': 'medium',
  'Moga': 'medium',
  'Barnala': 'medium',
  'Sangrur': 'medium',
  'Patiala': 'medium',
  'Fatehgarh Sahib': 'medium',
  'Rup Nagar': 'medium',
  'Mohali': 'medium',
  'Ludhiana': 'medium',
  'Ludhiana (East)': 'medium',
  'Ludhiana (West)': 'medium',
  'Jalandhar': 'medium',
  'Kapurthala': 'medium',
  'Hoshiarpur': 'medium',
  'Nawanshahr': 'medium',
  'Amritsar': 'medium',
  'Ajnala': 'medium',
  'Babu Bakala': 'medium',
  'Bhadaur': 'medium',
  'Tarn Taran': 'medium',
  'Bathinda': 'medium',
  'Mansa': 'medium',
  'Bhikhiwind': 'medium',
  
  // Low severity (green) - minimally affected areas
  'Nakodar': 'low',
  'Phillaur': 'low',
  'Shahkot': 'low',
  'Mehatpur': 'low',
  'Nabha': 'low',
  'Rajpura': 'low',
  'Samana': 'low',
  'Ghanaur': 'low',
  'Dera Bassi': 'low',
  'Kharar': 'low',
  'Morinda': 'low',
  'Chamkaur Sahib': 'low',
  'Kurali': 'low',
  'Anandpur Sahib': 'low',
  'Nangal': 'low',
  'Banga': 'low',
  'Balachaur': 'low',
  'Garhshankar': 'low',
  'Dasuya': 'low', // Note: Corrected from 'Dasua' which was also high
  'Mukerian': 'low',
  'Tanda': 'low',
  'Bhogpur': 'low',
  'Jalandhar - I': 'low',
  'Jalandhar - li': 'low'
  
};

// Types for the detailed information
export interface Need {
  type: string;
  urgency: string;
  icon: string;
}

export interface TehsilDetails {
  district: string;
  incidents: number;
  ngos: string[];
  needs: Need[];
}

// Mock data for detailed tehsil information
export const tehsilDetails: { [key: string]: TehsilDetails } = {
  // High Severity Tehsils (10+ incidents)
  'Dasua': {
    district: 'Hoshiarpur',
    incidents: 18,
    ngos: ['Khalsa Aid', 'Punjab Flood Relief', 'Hoshiarpur Seva Society'],
    needs: [
      { type: 'Emergency Rescue', urgency: 'high', icon: '🚣' },
      { type: 'Medical Camps', urgency: 'high', icon: '🚑' },
      { type: 'Clean Drinking Water', urgency: 'high', icon: '💧' }
    ]
  },
  'Dera Baba Nanak': {
    district: 'Gurdaspur',
    incidents: 22,
    ngos: ['Border Area Relief Org', 'United Sikhs', 'Gurdaspur Aid'],
    needs: [
      { type: 'Evacuation Support', urgency: 'high', icon: '🚌' },
      { type: 'Temporary Shelters', urgency: 'high', icon: '⛺' },
      { type: 'Food Packets', urgency: 'medium', icon: '🍞' }
    ]
  },
  'Gurdaspur': {
    district: 'Gurdaspur',
    incidents: 15,
    ngos: ['Border Relief Society', 'Gurdaspur Aid Group', 'Rapid Response Team'],
    needs: [
      { type: 'Emergency Medical', urgency: 'high', icon: '🚑' },
      { type: 'Clean Water', urgency: 'high', icon: '💧' },
      { type: 'Sanitation Kits', urgency: 'medium', icon: '🧼' }
    ]
  },
  'Batala': {
    district: 'Gurdaspur',
    incidents: 14,
    ngos: ['Batala Community Support', 'Punjab Relief Foundation'],
    needs: [
      { type: 'Medical Supplies', urgency: 'high', icon: '⚕️' },
      { type: 'Fodder for Livestock', urgency: 'medium', icon: '🐄' },
      { type: 'Power Restoration', urgency: 'medium', icon: '⚡' }
    ]
  },
  'Dhar Kalan': {
    district: 'Pathankot',
    incidents: 12,
    ngos: ['Pathankot Rescue Force', 'Himalayan Aid Society'],
    needs: [
      { type: 'Landslide Rescue', urgency: 'high', icon: '⛰️' },
      { type: 'Communication Lines', urgency: 'high', icon: '📡' },
      { type: 'Road Clearance', urgency: 'medium', icon: '🚧' }
    ]
  },
  'Abohar': {
    district: 'Fazilka',
    incidents: 16,
    ngos: ['Abohar Seva Samiti', 'Malwa Relief Services'],
    needs: [
      { type: 'Water Pump Outs', urgency: 'high', icon: ' Pumps' },
      { type: 'Disease Prevention', urgency: 'high', icon: '💉' },
      { type: 'Crop Damage Assessment', urgency: 'medium', icon: '🌾' }
    ]
  },
  'Firozpur': {
    district: 'Firozpur',
    incidents: 19,
    ngos: ['Border Security Relief', 'Firozpur Defense Aid', 'Sutlej River Watch'],
    needs: [
      { type: 'Boat Rescue Teams', urgency: 'high', icon: '🚣' },
      { type: 'Emergency Food Supply', urgency: 'high', icon: '🍞' },
      { type: 'Livestock Evacuation', urgency: 'medium', icon: '🐄' }
    ]
  },

  // Medium Severity Tehsils (5-10 incidents)
  'Nihal Singhwala': {
    district: 'Moga',
    incidents: 8,
    ngos: ['Moga Farmers Union', 'Rural Aid Trust'],
    needs: [
      { type: 'Veterinary Support', urgency: 'medium', icon: '🐾' },
      { type: 'Fodder Supply', urgency: 'medium', icon: '🌾' },
      { type: 'Water Purification', urgency: 'low', icon: '💧' }
    ]
  },
  'Bhulath': {
    district: 'Kapurthala',
    incidents: 6,
    ngos: ['Kapurthala Welfare Society', 'Sikh Relief'],
    needs: [
      { type: 'Medical Checkups', urgency: 'medium', icon: '⚕️' },
      { type: 'Sanitation Drive', urgency: 'low', icon: '🧼' },
      { type: 'School Supplies', urgency: 'low', icon: '📚' }
    ]
  },
   'Sunam': {
    district: 'Sangrur',
    incidents: 7,
    ngos: ['Sangrur Farmers Aid', 'Sunam Youth Club'],
    needs: [
      { type: 'Agricultural Support', urgency: 'medium', icon: '🌾' },
      { type: 'Water Testing Kits', urgency: 'low', icon: '🧪' },
      { type: 'Community Kitchen', urgency: 'low', icon: '🍲' }
    ]
  },
  'Fazilka': {
    district: 'Fazilka',
    incidents: 9,
    ngos: ['Fazilka Border Initiative', 'Rural Health Foundation'],
    needs: [
      { type: 'Mobile Health Vans', urgency: 'medium', icon: '🚑' },
      { type: 'Waterlogged Area Survey', urgency: 'medium', icon: '🗺️' },
      { type: 'Mosquito Nets', urgency: 'low', icon: '🦟' }
    ]
  },
  'Ludhiana': {
    district: 'Ludhiana',
    incidents: 8,
    ngos: ['Urban Relief Network', 'Punjab Medical Aid', 'Ludhiana Industrial Support'],
    needs: [
      { type: 'Food Supplies', urgency: 'medium', icon: '🍞' },
      { type: 'Shelter Materials', urgency: 'medium', icon: '🏠' },
      { type: 'Drainage Cleaning', urgency: 'low', icon: '🧹' }
    ]
  },
  'Jalandhar': {
    district: 'Jalandhar',
    incidents: 10,
    ngos: ['Jalandhar Relief Corps', 'Doaba Community Aid'],
    needs: [
      { type: 'Clean Water Tankers', urgency: 'medium', icon: '💧' },
      { type: 'Hygiene Kits', urgency: 'medium', icon: '🧼' },
      { type: 'Educational Materials', urgency: 'low', icon: '📚' }
    ]
  },
  'Amritsar': {
    district: 'Amritsar',
    incidents: 6,
    ngos: ['Golden Temple Relief', 'Amritsar Community Aid'],
    needs: [
      { type: 'Community Kitchens', urgency: 'medium', icon: '🍲' },
      { type: 'Psychological Support', urgency: 'low', icon: '❤️' },
      { type: 'Heritage Site Protection', urgency: 'low', icon: '🏛️' }
    ]
  },
  'Patiala': {
    district: 'Patiala',
    incidents: 7,
    ngos: ['Royal Relief Society', 'Patiala Heritage Aid'],
    needs: [
      { type: 'Water Stagnation Removal', urgency: 'medium', icon: ' Pumps' },
      { type: 'Agricultural Support', urgency: 'medium', icon: '🌾' },
      { type: 'Cultural Preservation', urgency: 'low', icon: '🏛️' }
    ]
  },
  'Bathinda': {
    district: 'Bathinda',
    incidents: 9,
    ngos: ['Bathinda Energy Relief', 'Malwa Welfare Society'],
    needs: [
      { type: 'Power Restoration', urgency: 'medium', icon: '⚡' },
      { type: 'Industrial Safety', urgency: 'medium', icon: '⚙️' },
      { type: 'Clean Drinking Water', urgency: 'low', icon: '💧' }
    ]
  },
  'Hoshiarpur': {
    district: 'Hoshiarpur',
    incidents: 5,
    ngos: ['Hoshiarpur Hills Relief', 'Mountain Rescue Team'],
    needs: [
      { type: 'Medical Aid', urgency: 'medium', icon: '🚑' },
      { type: 'Forest Fire Control', urgency: 'low', icon: '🚨' },
      { type: 'Landslide Monitoring', urgency: 'low', icon: '⛰️' }
    ]
  },
   'Sangrur': {
    district: 'Sangrur',
    incidents: 6,
    ngos: ['Sangrur Agricultural Relief', 'Farmers Aid Society'],
    needs: [
      { type: 'Crop Protection', urgency: 'medium', icon: '🌾' },
      { type: 'Livestock Care', urgency: 'medium', icon: '🐄' },
      { type: 'Financial Aid Info', urgency: 'low', icon: '💰' }
    ]
  },

  // Low Severity Tehsils (<5 incidents)
  'Nakodar': {
    district: 'Jalandhar',
    incidents: 4,
    ngos: ['Nakodar Welfare Group', 'Doaba Seva Dal'],
    needs: [
      { type: 'Road Repair', urgency: 'low', icon: '🚧' },
      { type: 'Sanitation Awareness', urgency: 'low', icon: '🧼' }
    ]
  },
  'Phillaur': {
    district: 'Jalandhar',
    incidents: 3,
    ngos: ['Sutlej River Cleanup', 'Phillaur Youth Services'],
    needs: [
      { type: 'Riverbank Strengthening', urgency: 'low', icon: '🏞️' },
      { type: 'School Rebuilding', urgency: 'low', icon: '🏫' }
    ]
  },
  'Nabha': {
    district: 'Patiala',
    incidents: 2,
    ngos: ['Nabha Royal Foundation', 'Patiala Rural Aid'],
    needs: [
      { type: 'Infrastructure Assessment', urgency: 'low', icon: '🏗️' },
      { type: 'Community Counseling', urgency: 'low', icon: '❤️' }
    ]
  },
    'Kharar': {
    district: 'Mohali',
    incidents: 4,
    ngos: ['Mohali Urban Development', 'Kharar Resident Welfare'],
    needs: [
      { type: 'Drainage System Check', urgency: 'low', icon: ' M' },
      { type: 'Public Health Advisory', urgency: 'low', icon: '📢' }
    ]
  },
   'Anandpur Sahib': {
    district: 'Rupnagar',
    incidents: 3,
    ngos: ['Anandpur Sahib Heritage Found.', 'Sikh Heritage Society'],
    needs: [
      { type: 'Historical Site Protection', urgency: 'low', icon: '🏛️' },
      { type: 'Tourist Information', urgency: 'low', icon: '👣' }
    ]
  },

  // Add these entries to your existing 'tehsilDetails' object

// --- Remaining Medium Severity Tehsils (5-10 incidents) ---

'Muktsar': {
  district: 'Sri Muktsar Sahib',
  incidents: 9,
  ngos: ['Muktsar Social Welfare Society', 'Malwa Aid Foundation'],
  needs: [
    { type: 'Clean Drinking Water', urgency: 'medium', icon: '💧' },
    { type: 'Medical Checkups', urgency: 'medium', icon: '⚕️' },
    { type: 'Waterlogged Field Drainage', urgency: 'low', icon: '🚜' }
  ]
},
'Faridkot': {
  district: 'Faridkot',
  incidents: 7,
  ngos: ['Faridkot Relief Committee', 'Baba Farid Society'],
  needs: [
    { type: 'Food and Ration Kits', urgency: 'medium', icon: '🍞' },
    { type: 'Veterinary Aid', urgency: 'low', icon: '🐄' },
    { type: 'Damage Assessment', urgency: 'low', icon: '📝' }
  ]
},
'Moga': {
  district: 'Moga',
  incidents: 8,
  ngos: ['Moga Development Front', 'Rural Aid Trust'],
  needs: [
    { type: 'Temporary Shelters', urgency: 'medium', icon: '⛺' },
    { type: 'Fodder for Livestock', urgency: 'medium', icon: '🌾' },
    { type: 'Psychological Counseling', urgency: 'low', icon: '❤️' }
  ]
},
'Barnala': {
  district: 'Barnala',
  incidents: 5,
  ngos: ['Barnala Seva Kendra', 'United Punjab Foundation'],
  needs: [
    { type: 'Sanitation Kits', urgency: 'medium', icon: '🧼' },
    { type: 'School Supply Restoration', urgency: 'low', icon: '📚' },
    { type: 'Power Supply Repair', urgency: 'low', icon: '⚡' }
  ]
},
'Fatehgarh Sahib': {
  district: 'Fatehgarh Sahib',
  incidents: 6,
  ngos: ['Fatehgarh Sahib Welfare Trust', 'Sikh Heritage Aid'],
  needs: [
    { type: 'Community Kitchen', urgency: 'medium', icon: '🍲' },
    { type: 'Historical Site Protection', urgency: 'low', icon: '🏛️' },
    { type: 'Road Clearance', urgency: 'low', icon: '🚧' }
  ]
},
'Rup Nagar': {
  district: 'Rupnagar',
  incidents: 9,
  ngos: ['Rupnagar Relief Society', 'Sutlej River Watch'],
  needs: [
    { type: 'Riverbank Monitoring', urgency: 'medium', icon: '🌊' },
    { type: 'Clean Water Tankers', urgency: 'medium', icon: '💧' },
    { type: 'Emergency Supplies', urgency: 'low', icon: '📦' }
  ]
},
'Mohali': {
  district: 'SAS Nagar (Mohali)',
  incidents: 7,
  ngos: ['Mohali City Aid', 'Chandigarh Capital Region Relief'],
  needs: [
    { type: 'Urban Drainage Clearing', urgency: 'medium', icon: ' M' },
    { type: 'Medical Assistance', urgency: 'medium', icon: '🚑' },
    { type: 'Traffic Management', urgency: 'low', icon: '🚦' }
  ]
},
'Kapurthala': {
  district: 'Kapurthala',
  incidents: 8,
  ngos: ['Kapurthala Heritage Foundation', 'Doaba Relief Services'],
  needs: [
    { type: 'Water Purification Tablets', urgency: 'medium', icon: '💊' },
    { type: 'Food Distribution', urgency: 'medium', icon: '🍞' },
    { type: 'Disease Surveillance', urgency: 'low', icon: '🔬' }
  ]
},
'Nawanshahr': {
  district: 'Shaheed Bhagat Singh Nagar',
  incidents: 6,
  ngos: ['SBS Nagar Welfare Society', 'Nawanshahr Youth Brigade'],
  needs: [
    { type: 'Agricultural Support', urgency: 'medium', icon: '🌾' },
    { type: 'Health Checkup Camps', urgency: 'low', icon: '⚕️' },
    { type: 'Infrastructure Survey', urgency: 'low', icon: '🏗️' }
  ]
},
'Tarn Taran': {
  district: 'Tarn Taran',
  incidents: 10,
  ngos: ['Tarn Taran Seva Society', 'Border Area Development Org'],
  needs: [
    { type: 'Emergency Medical Teams', urgency: 'medium', icon: '🚑' },
    { type: 'Boat Services for Transport', urgency: 'medium', icon: '🚣' },
    { type: 'Shelter Kits', urgency: 'low', icon: '🏠' }
  ]
},
'Mansa': {
  district: 'Mansa',
  incidents: 9,
  ngos: ['Mansa Rural Aid', 'Malwa Farmers Union'],
  needs: [
    { type: 'Crop Loss Compensation Aid', urgency: 'medium', icon: '💰' },
    { type: 'Veterinary Medicine', urgency: 'medium', icon: '💉' },
    { type: 'Clean Water Supply', urgency: 'low', icon: '💧' }
  ]
},

// --- Remaining Low Severity Tehsils (<5 incidents) ---

'Shahkot': {
  district: 'Jalandhar',
  incidents: 4,
  ngos: ['Shahkot Community Help', 'Doaba Seva Dal'],
  needs: [
    { type: 'Road Repair Assessment', urgency: 'low', icon: '🚧' },
    { type: 'Public Health Advisory', urgency: 'low', icon: '📢' }
  ]
},
'Mehatpur': {
  district: 'Jalandhar',
  incidents: 2,
  ngos: ['Mehatpur Social Club', 'Sutlej River Foundation'],
  needs: [
    { type: 'Sanitation Supplies', urgency: 'low', icon: '🧼' },
    { type: 'Water Quality Testing', urgency: 'low', icon: '🧪' }
  ]
},
'Rajpura': {
  district: 'Patiala',
  incidents: 4,
  ngos: ['Rajpura Industrial Aid', 'Patiala Relief Group'],
  needs: [
    { type: 'Drainage System Inspection', urgency: 'low', icon: ' M' },
    { type: 'Preventive Medicine Dist.', urgency: 'low', icon: '💊' }
  ]
},
'Samana': {
  district: 'Patiala',
  incidents: 3,
  ngos: ['Samana Welfare Association', 'Ghaggar River Watch'],
  needs: [
    { type: 'River Embankment Check', urgency: 'low', icon: '🌊' },
    { type: 'Community Awareness', urgency: 'low', icon: '🗣️' }
  ]
},
'Ghanaur': {
  district: 'Patiala',
  incidents: 2,
  ngos: ['Ghanaur Rural Support', 'Patiala Farmers Group'],
  needs: [
    { type: 'Crop Damage Survey', urgency: 'low', icon: '🌾' },
    { type: 'Govt. Scheme Info', urgency: 'low', icon: '📄' }
  ]
},
'Dera Bassi': {
  district: 'SAS Nagar (Mohali)',
  incidents: 4,
  ngos: ['Dera Bassi Industries Assoc.', 'Mohali Urban Relief'],
  needs: [
    { type: 'Clearing Waterlogged Roads', urgency: 'low', icon: '🛣️' },
    { type: 'Health and Hygiene Campaign', urgency: 'low', icon: '🧼' }
  ]
},
'Morinda': {
  district: 'Rupnagar',
  incidents: 3,
  ngos: ['Morinda Seva Society', 'Rupnagar District Aid'],
  needs: [
    { type: 'Infrastructure Assessment', urgency: 'low', icon: '🏗️' },
    { type: 'School Building Checks', urgency: 'low', icon: '🏫' }
  ]
},
'Chamkaur Sahib': {
  district: 'Rupnagar',
  incidents: 2,
  ngos: ['Chamkaur Sahib Historical Soc.', 'Rupnagar Heritage'],
  needs: [
    { type: 'Historical Site Water Damage', urgency: 'low', icon: '🏛️' },
    { type: 'Local Support Group', urgency: 'low', icon: '👥' }
  ]
},
'Kurali': {
  district: 'SAS Nagar (Mohali)',
  incidents: 3,
  ngos: ['Kurali Youth Federation', 'Mohali Community Support'],
  needs: [
    { type: 'Local Infrastructure Repair', urgency: 'low', icon: '🛠️' },
    { type: 'Cleanliness Drive', urgency: 'low', icon: '🧹' }
  ]
},
'Banga': {
  district: 'Shaheed Bhagat Singh Nagar',
  incidents: 2,
  ngos: ['Banga Development Trust', 'SBS Nagar Foundation'],
  needs: [
    { type: 'Agricultural Advisory', urgency: 'low', icon: '👨‍🌾' },
    { type: 'Local Market Support', urgency: 'low', icon: '🛒' }
  ]
},
'Balachaur': {
  district: 'Shaheed Bhagat Singh Nagar',
  incidents: 3,
  ngos: ['Balachaur Hillside Watch', 'Kandi Area Relief'],
  needs: [
    { type: 'Minor Landslide Checks', urgency: 'low', icon: '⛰️' },
    { type: 'Road Connectivity Report', urgency: 'low', icon: '🗺️' }
  ]
},
'Garhshankar': {
  district: 'Hoshiarpur',
  incidents: 4,
  ngos: ['Garhshankar Seva Dal', 'Hoshiarpur Hills Foundation'],
  needs: [
    { type: 'Stream Water Flow Check', urgency: 'low', icon: '🏞️' },
    { type: 'Community Preparedness', urgency: 'low', icon: '🎒' }
  ]
},
'Dasuya': {
  district: 'Hoshiarpur',
  incidents: 3,
  ngos: ['Dasuya Citizens Forum', 'Hoshiarpur Relief Team'],
  needs: [
    { type: 'Water Body Monitoring', urgency: 'low', icon: '🌊' },
    { type: 'Sanitation Supplies', urgency: 'low', icon: '🧼' }
  ]
},
'Mukerian': {
  district: 'Hoshiarpur',
  incidents: 4,
  ngos: ['Mukerian Power Plant Aid', 'Beas River Watch'],
  needs: [
    { type: 'Reservoir Level Info', urgency: 'low', icon: '🌊' },
    { type: 'Public Safety Briefings', urgency: 'low', icon: '📢' }
  ]
},
'Tanda': {
  district: 'Hoshiarpur',
  incidents: 2,
  ngos: ['Tanda Urmar Social Group', 'Hoshiarpur Community Aid'],
  needs: [
    { type: 'Local Health Centre Stock Check', urgency: 'low', icon: '🏥' },
    { type: 'Drainage Cleaning', urgency: 'low', icon: '🧹' }
  ]
},
'Bhogpur': {
  district: 'Jalandhar',
  incidents: 3,
  ngos: ['Bhogpur Sugar Mill Aid', 'Jalandhar Rural Support'],
  needs: [
    { type: 'Support for Farm Laborers', urgency: 'low', icon: '👥' },
    { type: 'Road Access Checks', urgency: 'low', icon: '🛣️' }
  ]
}  // ... and so on for all other tehsils. This is a representative sample.
//  // A complete list would be very long. You can follow the pattern above.
};

// Helper Functions
export const getColor = (severity: string): string => {
  switch (severity) {
    case 'high': return '#dc2626';
    case 'medium': return '#f59e0b';
    case 'low': return '#10b981';
    default: return '#6b7280';
  }
};

export const getTextColor = (severity: string): string => {
  switch (severity) {
    case 'high': return '#ffffff';
    case 'medium': return '#ffffff';
    case 'low': return '#ffffff';
    default: return '#ffffff';
  }
};

export const getHoverColor = (severity: string): string => {
  switch (severity) {
    case 'high': return '#b91c1c';
    case 'medium': return '#d97706';
    case 'low': return '#059669';
    default: return '#4b5563';
  }
};

export const getUrgencyColor = (urgency: string): string => {
  switch (urgency) {
    case 'high': return '#dc2626';
    case 'medium': return '#f59e0b';
    case 'low': return '#10b981';
    default: return '#6b7280';
  }
};

export const getUrgencyText = (urgency: string): string => {
  switch (urgency) {
    case 'high': return 'High Urgency';
    case 'medium': return 'Medium Urgency';
    case 'low': return 'Low Urgency';
    default: return 'Unknown';
  }
};