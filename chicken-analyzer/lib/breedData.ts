export type BreedInfo = {
  name: string;
  origin: string;
  originFlag: string;
  purpose: ('Egg' | 'Meat' | 'Dual' | 'Ornamental')[];
  eggsPerYear: number;
  eggColor: string;
  temperament: string;
  temperamentType: 'Docile' | 'Active' | 'Aggressive' | 'Flighty';
  weightRangeKg: { male: string; female: string };
  peakLayingMonths: number[]; // 1-12
  broodiness: 'Rarely' | 'Sometimes' | 'Often';
  notes: string;
};

const BREED_DATA: Record<string, BreedInfo> = {
  'Rhode Island Red': {
    name: 'Rhode Island Red',
    origin: 'United States',
    originFlag: '🇺🇸',
    purpose: ['Dual'],
    eggsPerYear: 260,
    eggColor: 'Brown',
    temperament: 'Calm & Friendly',
    temperamentType: 'Docile',
    weightRangeKg: { male: '3.9kg', female: '2.9kg' },
    peakLayingMonths: [3, 4, 5, 9, 10, 11],
    broodiness: 'Rarely',
    notes: 'One of the most popular dual-purpose breeds. Excellent layers, hardy in most climates.',
  },
  'Leghorn': {
    name: 'Leghorn',
    origin: 'Italy',
    originFlag: '🇮🇹',
    purpose: ['Egg'],
    eggsPerYear: 300,
    eggColor: 'White',
    temperament: 'Alert & Independent',
    temperamentType: 'Flighty',
    weightRangeKg: { male: '2.7kg', female: '2.0kg' },
    peakLayingMonths: [2, 3, 4, 5, 9, 10, 11],
    broodiness: 'Rarely',
    notes: 'The commercial egg-laying champion. White Leghorns dominate industrial egg production worldwide.',
  },
  'Plymouth Rock': {
    name: 'Plymouth Rock',
    origin: 'United States',
    originFlag: '🇺🇸',
    purpose: ['Dual'],
    eggsPerYear: 200,
    eggColor: 'Brown',
    temperament: 'Gentle & Curious',
    temperamentType: 'Docile',
    weightRangeKg: { male: '4.3kg', female: '3.4kg' },
    peakLayingMonths: [3, 4, 5, 9, 10],
    broodiness: 'Sometimes',
    notes: 'Excellent backyard breed — cold hardy, easy to handle, consistent layers.',
  },
  'Silkie': {
    name: 'Silkie',
    origin: 'China/Southeast Asia',
    originFlag: '🇨🇳',
    purpose: ['Ornamental'],
    eggsPerYear: 100,
    eggColor: 'Cream',
    temperament: 'Sweet & Gentle',
    temperamentType: 'Docile',
    weightRangeKg: { male: '1.8kg', female: '1.4kg' },
    peakLayingMonths: [4, 5, 6, 9, 10],
    broodiness: 'Often',
    notes: 'Famous for fluffy plumage and black skin. Exceptional mothers — frequently go broody.',
  },
  'Sussex': {
    name: 'Sussex',
    origin: 'United Kingdom',
    originFlag: '🇬🇧',
    purpose: ['Dual'],
    eggsPerYear: 250,
    eggColor: 'Light Brown',
    temperament: 'Calm & Friendly',
    temperamentType: 'Docile',
    weightRangeKg: { male: '4.1kg', female: '3.2kg' },
    peakLayingMonths: [3, 4, 5, 9, 10, 11],
    broodiness: 'Sometimes',
    notes: 'Ancient English breed, very hardy and adaptable. Speckled variety is the most popular.',
  },
  'Australorp': {
    name: 'Australorp',
    origin: 'Australia',
    originFlag: '🇦🇺',
    purpose: ['Dual'],
    eggsPerYear: 280,
    eggColor: 'Brown',
    temperament: 'Calm & Friendly',
    temperamentType: 'Docile',
    weightRangeKg: { male: '3.9kg', female: '2.9kg' },
    peakLayingMonths: [3, 4, 5, 9, 10],
    broodiness: 'Rarely',
    notes: 'World record holder for egg production. Gorgeous black plumage with a green sheen.',
  },
  'Wyandotte': {
    name: 'Wyandotte',
    origin: 'United States',
    originFlag: '🇺🇸',
    purpose: ['Dual'],
    eggsPerYear: 200,
    eggColor: 'Brown',
    temperament: 'Docile but bold',
    temperamentType: 'Docile',
    weightRangeKg: { male: '3.9kg', female: '2.9kg' },
    peakLayingMonths: [3, 4, 9, 10, 11],
    broodiness: 'Sometimes',
    notes: 'Cold-hardy with rose comb. Silver-laced variety is especially popular for shows.',
  },
  'Orpington': {
    name: 'Orpington',
    origin: 'United Kingdom',
    originFlag: '🇬🇧',
    purpose: ['Dual'],
    eggsPerYear: 175,
    eggColor: 'Light Brown',
    temperament: 'Gentle & Calm',
    temperamentType: 'Docile',
    weightRangeKg: { male: '4.5kg', female: '3.6kg' },
    peakLayingMonths: [3, 4, 5, 9, 10],
    broodiness: 'Often',
    notes: 'Fluffy, lovable breed. Buff Orpington is a backyard favorite for its docile nature.',
  },
  'Brahma': {
    name: 'Brahma',
    origin: 'United States (from India)',
    originFlag: '🇺🇸',
    purpose: ['Meat', 'Dual'],
    eggsPerYear: 150,
    eggColor: 'Brown',
    temperament: 'Gentle Giant',
    temperamentType: 'Docile',
    weightRangeKg: { male: '5.5kg', female: '4.3kg' },
    peakLayingMonths: [10, 11, 12, 1, 2, 3],
    broodiness: 'Sometimes',
    notes: 'One of the largest chicken breeds. Remarkably calm for their size. Lay well in winter.',
  },
  'Easter Egger': {
    name: 'Easter Egger',
    origin: 'United States (hybrid)',
    originFlag: '🇺🇸',
    purpose: ['Egg'],
    eggsPerYear: 250,
    eggColor: 'Blue/Green/Pink',
    temperament: 'Curious & Friendly',
    temperamentType: 'Active',
    weightRangeKg: { male: '2.7kg', female: '2.0kg' },
    peakLayingMonths: [3, 4, 5, 9, 10],
    broodiness: 'Rarely',
    notes: 'Not a true breed but a hybrid known for colorful eggs. Extremely popular in backyard flocks.',
  },
  'Cochin': {
    name: 'Cochin',
    origin: 'China',
    originFlag: '🇨🇳',
    purpose: ['Ornamental'],
    eggsPerYear: 160,
    eggColor: 'Brown',
    temperament: 'Very Gentle',
    temperamentType: 'Docile',
    weightRangeKg: { male: '5.0kg', female: '3.9kg' },
    peakLayingMonths: [3, 4, 5, 9, 10],
    broodiness: 'Often',
    notes: 'Heavily feathered feet and legs. Very broody, great foster mothers for other breeds.',
  },
  'Polish': {
    name: 'Polish',
    origin: 'Netherlands',
    originFlag: '🇳🇱',
    purpose: ['Ornamental'],
    eggsPerYear: 150,
    eggColor: 'White',
    temperament: 'Quirky & Nervous',
    temperamentType: 'Flighty',
    weightRangeKg: { male: '2.7kg', female: '2.0kg' },
    peakLayingMonths: [4, 5, 6, 8, 9],
    broodiness: 'Rarely',
    notes: 'Famous for their spectacular feathered crests. V-shaped comb, gentle but can be easily startled.',
  },
  'Marans': {
    name: 'Marans',
    origin: 'France',
    originFlag: '🇫🇷',
    purpose: ['Dual'],
    eggsPerYear: 180,
    eggColor: 'Very Dark Brown',
    temperament: 'Active & Independent',
    temperamentType: 'Active',
    weightRangeKg: { male: '4.0kg', female: '3.0kg' },
    peakLayingMonths: [3, 4, 5, 9, 10, 11],
    broodiness: 'Sometimes',
    notes: 'Prized for their extraordinarily dark chocolate-brown eggs. Popular with gourmet chefs.',
  },
  'Bantam': {
    name: 'Bantam',
    origin: 'Various',
    originFlag: '🌏',
    purpose: ['Ornamental'],
    eggsPerYear: 100,
    eggColor: 'Varies',
    temperament: 'Bold & Spirited',
    temperamentType: 'Active',
    weightRangeKg: { male: '0.9kg', female: '0.7kg' },
    peakLayingMonths: [4, 5, 6, 9, 10],
    broodiness: 'Often',
    notes: 'Miniature chickens — about 1/4 the size of standard breeds. Full of personality.',
  },
  'Cornish Cross': {
    name: 'Cornish Cross',
    origin: 'United States (hybrid)',
    originFlag: '🇺🇸',
    purpose: ['Meat'],
    eggsPerYear: 50,
    eggColor: 'Brown',
    temperament: 'Calm & Lethargic',
    temperamentType: 'Docile',
    weightRangeKg: { male: '5.0kg', female: '4.3kg' },
    peakLayingMonths: [],
    broodiness: 'Rarely',
    notes: 'The commercial broiler breed. Grows incredibly fast — market weight in 6-8 weeks.',
  },
};

export function getBreedInfo(breedName: string): BreedInfo | null {
  // Exact match first
  if (BREED_DATA[breedName]) return BREED_DATA[breedName];

  // Fuzzy match — find partial overlap
  const lower = breedName.toLowerCase();
  for (const [key, data] of Object.entries(BREED_DATA)) {
    if (lower.includes(key.toLowerCase()) || key.toLowerCase().includes(lower)) {
      return data;
    }
  }
  return null;
}

export function getEggLayingStatus(
  breed: BreedInfo | null,
  ageStage: string,
  sex: string
): { status: string; eggsPerWeek: string; peakLabel: string; color: string } | null {
  if (sex !== 'Female') return null;

  const currentMonth = new Date().getMonth() + 1;

  if (ageStage === 'Chick' || ageStage === 'Juvenile') {
    return { status: 'Too Young', eggsPerWeek: '0', peakLabel: 'Not laying yet', color: '#8a9bb5' };
  }
  if (ageStage === 'Senior') {
    return { status: 'Declining', eggsPerWeek: '1–2', peakLabel: 'Past peak production', color: '#fb923c' };
  }

  if (!breed) {
    // Generic estimate
    const inPeak = [3, 4, 5, 9, 10, 11].includes(currentMonth);
    return {
      status: inPeak ? 'Active' : 'Seasonal Lull',
      eggsPerWeek: inPeak ? '4–5' : '2–3',
      peakLabel: 'Spring & Autumn',
      color: inPeak ? '#34d399' : '#f5a623',
    };
  }

  const eggsPerWeek = (breed.eggsPerYear / 52).toFixed(0);
  const inPeak = breed.peakLayingMonths.includes(currentMonth);
  const peakMonthNames = breed.peakLayingMonths
    .map(m => ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1])
    .join(', ');

  if (ageStage === 'Young Adult') {
    return {
      status: 'Starting to Lay',
      eggsPerWeek: `${Math.max(1, Number(eggsPerWeek) - 2)}–${eggsPerWeek}`,
      peakLabel: `Peak: ${peakMonthNames || 'Year-round'}`,
      color: '#00d4b4',
    };
  }

  return {
    status: inPeak ? 'Peak Active' : 'Active',
    eggsPerWeek: inPeak
      ? `${eggsPerWeek}–${Number(eggsPerWeek) + 1}`
      : `${Math.max(1, Number(eggsPerWeek) - 2)}–${eggsPerWeek}`,
    peakLabel: `Peak: ${peakMonthNames || 'Year-round'}`,
    color: inPeak ? '#34d399' : '#f5a623',
  };
}
