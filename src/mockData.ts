// Mock data for Punjab tehsils flood severity levels
export const tehsilSeverity: { [key: string]: string } = {
  // High severity (red) - severely affected areas
  'Dasua': 'high',
  'Dera Baba Nanak': 'high',
  'Gurdaspur': 'high',
  'Batala': 'high',
  'Dhar Kalan': 'high',
  'Abohar': 'high',
  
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
  'Rupnagar': 'medium',
  'Mohali': 'medium',
  'Ludhiana': 'medium',
  'Jalandhar': 'medium',
  'Kapurthala': 'medium',
  'Hoshiarpur': 'medium',
  'Nawanshahr': 'medium',
  'Amritsar': 'medium',
  'Tarn Taran': 'medium',
  'Firozpur': 'medium',
  'Bathinda': 'medium',
  'Mansa': 'medium',
  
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
  'Dasuya': 'low',
  'Mukerian': 'low',
  'Tanda': 'low',
  'Urmar Tanda': 'low',
  'Bhogpur': 'low'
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
  'Khanna': {
    district: 'Ludhiana',
    incidents: 12,
    ngos: ['Helping Hands Punjab', 'Rural Aid Trust', 'Punjab Relief Foundation'],
    needs: [
      { type: 'Medical supplies', urgency: 'high', icon: '🚑' },
      { type: 'Education resources', urgency: 'medium', icon: '📚' },
      { type: 'Water Sanitation', urgency: 'low', icon: '🚰' }
    ]
  },
  'Ludhiana': {
    district: 'Ludhiana',
    incidents: 8,
    ngos: ['Urban Relief Network', 'Punjab Medical Aid'],
    needs: [
      { type: 'Food supplies', urgency: 'high', icon: '🍞' },
      { type: 'Shelter materials', urgency: 'medium', icon: '🏠' }
    ]
  },
  'Gurdaspur': {
    district: 'Gurdaspur',
    incidents: 15,
    ngos: ['Border Relief Society', 'Gurdaspur Aid Group'],
    needs: [
      { type: 'Emergency medical', urgency: 'high', icon: '🚑' },
      { type: 'Transportation', urgency: 'high', icon: '🚗' },
      { type: 'Communication equipment', urgency: 'medium', icon: '📡' }
    ]
  },
  'Amritsar': {
    district: 'Amritsar',
    incidents: 6,
    ngos: ['Golden Temple Relief', 'Amritsar Community Aid'],
    needs: [
      { type: 'Religious supplies', urgency: 'medium', icon: '⛪' },
      { type: 'Tourist assistance', urgency: 'low', icon: '👣' }
    ]
  },
  'Jalandhar': {
    district: 'Jalandhar',
    incidents: 10,
    ngos: ['Jalandhar Relief Corps', 'Punjab Sports Aid'],
    needs: [
      { type: 'Sports equipment', urgency: 'low', icon: '⚽' },
      { type: 'Educational materials', urgency: 'medium', icon: '📚' }
    ]
  },
  'Patiala': {
    district: 'Patiala',
    incidents: 7,
    ngos: ['Royal Relief Society', 'Patiala Heritage Aid'],
    needs: [
      { type: 'Cultural preservation', urgency: 'low', icon: '🏛️' },
      { type: 'Agricultural support', urgency: 'medium', icon: '🌾' }
    ]
  },
  'Bathinda': {
    district: 'Bathinda',
    incidents: 9,
    ngos: ['Bathinda Energy Relief', 'Thermal Plant Aid'],
    needs: [
      { type: 'Power restoration', urgency: 'high', icon: '⚡' },
      { type: 'Industrial safety', urgency: 'medium', icon: '⚙️' }
    ]
  },
  'Hoshiarpur': {
    district: 'Hoshiarpur',
    incidents: 5,
    ngos: ['Hoshiarpur Hills Relief', 'Mountain Rescue Team'],
    needs: [
      { type: 'Mountain rescue', urgency: 'medium', icon: '⛰️' },
      { type: 'Forest fire control', urgency: 'low', icon: '🚨' }
    ]
  },
  'Firozpur': {
    district: 'Firozpur',
    incidents: 11,
    ngos: ['Border Security Relief', 'Firozpur Defense Aid'],
    needs: [
      { type: 'Border security', urgency: 'high', icon: '🛡️' },
      { type: 'Military support', urgency: 'medium', icon: '👥' }
    ]
  },
  'Sangrur': {
    district: 'Sangrur',
    incidents: 4,
    ngos: ['Sangrur Agricultural Relief', 'Farmers Aid Society'],
    needs: [
      { type: 'Crop protection', urgency: 'medium', icon: '🌾' },
      { type: 'Livestock care', urgency: 'low', icon: '🐄' }
    ]
  }
};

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