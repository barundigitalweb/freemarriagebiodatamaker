export interface BiodataData {
  // Title / Heading
  headerText: string; // e.g. "|| Shree Ganeshay Namah ||" or "Bismillah-ir-Rahman-ir-Rahim" or "Biodata"
  title: string; // "MARRIAGE BIODATA" or "বিবাহের বায়োডাটা"

  // Personal Info
  fullName: string;
  gender: 'male' | 'female';
  dob: string;
  birthTime: string;
  birthPlace: string;
  height: string;
  complexion: string;
  bloodGroup: string;
  motherTongue: string;
  maritalStatus: string;
  diet: string;

  // Astrological / Religious (Optional)
  religion: string;
  caste: string;
  subCaste: string;
  gotra: string;
  rashi: string;
  nakshatra: string;
  manglik: string;
  sect?: string; // e.g. Sunni / Hanafi / Shia
  namaz?: string; // e.g. 5 Times Daily / Regular
  roza?: string; // e.g. Keeps Ramadan Fasts
  quran?: string; // e.g. Fluent Reciter / Hafiz-e-Quran

  // Education & Career
  education: string;
  collegeUniversity: string;
  occupation: string;
  jobTitle: string;
  companyName: string;
  income: string;
  workLocation: string;

  // Family Info
  fatherName: string;
  fatherOccupation: string;
  motherName: string;
  motherOccupation: string;
  totalBrothers: string;
  marriedBrothers: string;
  totalSisters: string;
  marriedSisters: string;
  familyType: string; // Nuclear / Joint
  familyValues: string; // Moderate / Traditional / Liberal
  nativePlace: string;

  // Contact Info
  contactPerson: string;
  primaryPhone: string;
  secondaryPhone: string;
  email: string;
  address: string;

  // Photo
  photoUrl: string | null;

  // User-defined extra fields (Hobbies, Mama Details, Partner Preferences, etc.)
  customFields?: CustomFieldItem[];
}

export interface CustomFieldItem {
  id: string;
  label: string;
  value: string;
}

export type TemplateCategory = 'traditional' | 'modern' | 'floral' | 'royal' | 'nikah';

export type TemplateId =
  | 'royal-maroon'
  | 'teal-mandap'
  | 'pastel-bloom'
  | 'indigo-imperial'
  | 'terracotta-pills'
  | 'golden-jaali'
  | 'azure-filigree'
  | 'indigo-waterbloom'
  | 'slate-ribbon'
  | 'bronze-meander'
  | 'saffron-gold'
  | 'temple-gold'
  | 'ruby-crimson'
  | 'regal-blue'
  | 'rose-gold'
  | 'peacock-teal'
  | 'lavender-blossom'
  | 'classic-elegance'
  | 'emerald-divine'
  | 'sapphire-noor';

export interface BiodataTemplate {
  id: TemplateId;
  name: string;
  description: string;
  category: TemplateCategory;
  primaryColor: string;
  secondaryColor: string;
  borderColor: string;
  bgGradient: string;
  badge: string;
}

export const BIODATA_TEMPLATES: BiodataTemplate[] = [
  {
    id: 'royal-maroon',
    name: 'Royal Imperial (Velvet Maroon)',
    description: 'Deep velvet damask, ornate circular mandala frame around photo, royal quote & golden filigree dividers',
    category: 'royal',
    primaryColor: '#881337',
    secondaryColor: '#f59e0b',
    borderColor: '#b45309',
    bgGradient: 'from-[#380812] via-[#4a0518] to-[#28040d]',
    badge: 'Royal Imperial 👑'
  },
  {
    id: 'teal-mandap',
    name: 'Peacock Mandap Heritage (Marigold)',
    description: 'Deep peacock-teal card adorned with festive marigold flower garlands, subtle lotus mandala watermark & warm gold type',
    category: 'royal',
    primaryColor: '#064e3b',
    secondaryColor: '#fbbf24',
    borderColor: '#f59e0b',
    bgGradient: 'from-[#06383b] via-[#0a4a4e] to-[#05292b]',
    badge: 'Mandap Teal 🌼'
  },
  {
    id: 'pastel-bloom',
    name: 'Blush Mint Botanical (Floral)',
    description: 'Fresh mint-champagne wash with delicate watercolor rose sprays in opposite corners & optional circular portrait frame',
    category: 'floral',
    primaryColor: '#0f766e',
    secondaryColor: '#e11d48',
    borderColor: '#6ee7b7',
    bgGradient: 'from-[#f0fdf8] via-[#ffffff] to-[#fdf2f8]',
    badge: 'Floral Bride 🌸'
  },
  {
    id: 'indigo-imperial',
    name: 'Midnight Sapphire & Gold Crest',
    description: 'Rich midnight indigo card featuring glowing antique gold borders, sacred Om crest & golden diamond flourish footer',
    category: 'royal',
    primaryColor: '#1e1b4b',
    secondaryColor: '#facc15',
    borderColor: '#eab308',
    bgGradient: 'from-[#0c1438] via-[#131d4c] to-[#090f2b]',
    badge: 'Midnight Gold ✨'
  },
  {
    id: 'terracotta-pills',
    name: 'Saffron Terracotta & Pill Badges',
    description: 'Distinctive top-left portrait layout, burnt-sienna outer border, subtle corner mandala & crisp solid pill section headers',
    category: 'traditional',
    primaryColor: '#7c2d12',
    secondaryColor: '#c2410c',
    borderColor: '#c2410c',
    bgGradient: 'from-[#fffdf9] via-white to-orange-50/30',
    badge: 'Terracotta Pill 🏺'
  },
  {
    id: 'golden-jaali',
    name: 'Golden Scalloped Lace (Borderless Ivory)',
    description: 'Minimalist borderless warm ivory sheet crowned by an intricate antique-gold scalloped lace valance & delicate footer trim',
    category: 'modern',
    primaryColor: '#92400e',
    secondaryColor: '#d97706',
    borderColor: '#d97706',
    bgGradient: 'from-[#fffef9] via-white to-amber-50/20',
    badge: 'Golden Lace ⚜️'
  },
  {
    id: 'azure-filigree',
    name: 'Sky Matte Baroque Filigree',
    description: 'Soft powder sky-blue outer frame housing a crisp rounded inner card with baroque corner scrollwork & circular portrait',
    category: 'floral',
    primaryColor: '#1d4ed8',
    secondaryColor: '#0284c7',
    borderColor: '#7dd3fc',
    bgGradient: 'from-[#e0f2fe] via-[#f0f9ff] to-[#e0f2fe]',
    badge: 'Azure Circle 💠'
  },
  {
    id: 'indigo-waterbloom',
    name: 'Sapphire Ink Botanicals (Borderless)',
    description: 'Airy borderless porcelain sheet accented with layered indigo-cobalt botanical blossoms in opposite corners & crisp navy type',
    category: 'floral',
    primaryColor: '#1e3a8a',
    secondaryColor: '#3b82f6',
    borderColor: '#6366f1',
    bgGradient: 'from-[#eef2ff]/60 via-white to-[#eff6ff]',
    badge: 'Indigo Bloom 💙'
  },
  {
    id: 'slate-ribbon',
    name: 'Nordic Slate Ribbon (Minimal Editorial)',
    description: 'Clean architectural layout anchored by slate-blue top and bottom horizontal bands, vector emblem & ultra-readable type',
    category: 'modern',
    primaryColor: '#334155',
    secondaryColor: '#475569',
    borderColor: '#475569',
    bgGradient: 'from-white via-slate-50/30 to-white',
    badge: 'Editorial Slate 🏛️'
  },
  {
    id: 'bronze-meander',
    name: 'Antique Bronze Geometric Frame',
    description: 'Warm linen paper with stepped bronze geometric corner fretwork & classic refined double hairline borders for clean printing',
    category: 'traditional',
    primaryColor: '#6b4423',
    secondaryColor: '#8b5e3c',
    borderColor: '#a18068',
    bgGradient: 'from-[#fdfbf7] via-white to-stone-50/40',
    badge: 'Bronze Classic 📜'
  },
  {
    id: 'saffron-gold',
    name: 'Vedic Traditional (Ganesha Watermark)',
    description: 'Warm ivory parchment with sacred Sri Ganeshay Namah calligraphy header and subtle Lord Ganesha line watermark',
    category: 'traditional',
    primaryColor: '#c2410c',
    secondaryColor: '#d97706',
    borderColor: '#ea580c',
    bgGradient: 'from-amber-50/50 via-white to-orange-50/30',
    badge: 'Auspicious Vedic 🪔'
  },
  {
    id: 'temple-gold',
    name: 'Divine Temple Gold (Kanjeevaram)',
    description: 'Warm sacred golden ivory parchment with temple pillar borders, deepam motifs & traditional South Indian Vedic elegance',
    category: 'traditional',
    primaryColor: '#854d0e',
    secondaryColor: '#ca8a04',
    borderColor: '#b45309',
    bgGradient: 'from-amber-50/70 via-[#fffdf9] to-amber-50/40',
    badge: 'Divine Temple 🛕'
  },
  {
    id: 'ruby-crimson',
    name: 'Royal Rajasthani Crimson (Sindoor & Zari)',
    description: 'Auspicious Sindoor Red with gleaming gold zari borders, royal jaali filigree & heritage floral corner motifs',
    category: 'traditional',
    primaryColor: '#9f1239',
    secondaryColor: '#d97706',
    borderColor: '#e11d48',
    bgGradient: 'from-rose-50/50 via-white to-amber-50/30',
    badge: 'Auspicious Sindoor 🌺'
  },
  {
    id: 'regal-blue',
    name: 'Regal Navy & Gold',
    description: 'Sophisticated & Prestigious Royal Blue with Elegant Gold Borders',
    category: 'royal',
    primaryColor: '#1e3a8a',
    secondaryColor: '#b45309',
    borderColor: '#d97706',
    bgGradient: 'from-blue-50/30 via-white to-slate-50',
    badge: 'Regal & Premium 💎'
  },
  {
    id: 'rose-gold',
    name: 'Rose Gold & Floral Pastel',
    description: 'Chic, Modern & Delicate Pastel Floral Palette (Popular with Brides)',
    category: 'floral',
    primaryColor: '#be123c',
    secondaryColor: '#f43f5e',
    borderColor: '#fb7185',
    bgGradient: 'from-rose-50/50 via-white to-pink-50/30',
    badge: 'Romantic & Soft 🌸'
  },
  {
    id: 'peacock-teal',
    name: 'Royal Peacock Teal & Gold',
    description: 'Majestic Peacock Teal with Antique Golden Accents & Imperial Heritage Borders',
    category: 'royal',
    primaryColor: '#0f766e',
    secondaryColor: '#b45309',
    borderColor: '#0d9488',
    bgGradient: 'from-teal-50/40 via-white to-emerald-50/20',
    badge: 'Royal Heritage 🦚'
  },
  {
    id: 'lavender-blossom',
    name: 'Modern Lavender Luxe (Elite Pastel)',
    description: 'Contemporary lilac & soft orchid palette with champagne accents, tailored for modern NRI & urban professionals',
    category: 'floral',
    primaryColor: '#581c87',
    secondaryColor: '#9333ea',
    borderColor: '#a855f7',
    bgGradient: 'from-purple-50/40 via-white to-fuchsia-50/20',
    badge: 'Modern Luxe 💜'
  },
  {
    id: 'classic-elegance',
    name: 'Classic Monochrome Crisp',
    description: 'Ultra Clean, Formal & High-Contrast Layout for Perfect Physical Printing',
    category: 'modern',
    primaryColor: '#0f172a',
    secondaryColor: '#475569',
    borderColor: '#334155',
    bgGradient: 'from-white via-slate-50/40 to-white',
    badge: 'Print-Friendly 📄'
  },
  {
    id: 'emerald-divine',
    name: 'Muslim Nikah (Emerald & Lanterns)',
    description: 'Dark emerald green with golden mosque dome arch, hanging fanous lanterns, Bismillah calligraphy & floral footer',
    category: 'nikah',
    primaryColor: '#064e3b',
    secondaryColor: '#d4af37',
    borderColor: '#d4af37',
    bgGradient: 'from-[#092d2d] via-[#0e3a3a] to-[#072424]',
    badge: 'Nikah Special 🌙'
  },
  {
    id: 'sapphire-noor',
    name: 'Islamic Royal Noor (Midnight Sapphire)',
    description: 'Regal midnight sapphire blue with golden crescent moon, arabesque geometric star border & Bismillah header',
    category: 'nikah',
    primaryColor: '#172554',
    secondaryColor: '#facc15',
    borderColor: '#3b82f6',
    bgGradient: 'from-[#0a192f] via-[#112240] to-[#071324]',
    badge: 'Royal Noor ✨'
  }
];

export const INITIAL_BIODATA_DATA: BiodataData = {
  headerText: '|| Shree Ganeshay Namah ||',
  title: 'MARRIAGE BIODATA',
  fullName: 'Rahul Sharma',
  gender: 'male',
  dob: '15/08/1996',
  birthTime: '06:45 AM',
  birthPlace: 'New Delhi',
  height: '5 ft 10 in (178 cm)',
  complexion: 'Fair',
  bloodGroup: 'B+',
  motherTongue: 'Hindi / English',
  maritalStatus: 'Never Married',
  diet: 'Vegetarian',

  religion: 'Hindu',
  caste: 'Brahmin',
  subCaste: 'Saraswat',
  gotra: 'Kashyap',
  rashi: 'Leo (सिंह)',
  nakshatra: 'Magha',
  manglik: 'Non-Manglik',

  education: 'B.Tech in Computer Science',
  collegeUniversity: 'Delhi University',
  occupation: 'Working Professional',
  jobTitle: 'Senior Software Engineer',
  companyName: 'MNC Tech Firm',
  income: '₹ 18,00,000 / Annum',
  workLocation: 'Bangalore / Gurgaon',

  fatherName: 'Mr. Ramesh Sharma',
  fatherOccupation: 'Retired Government Officer',
  motherName: 'Mrs. Sunita Sharma',
  motherOccupation: 'Homemaker',
  totalBrothers: '1 (Elder, Married)',
  marriedBrothers: '1',
  totalSisters: '1 (Younger, Unmarried)',
  marriedSisters: '0',
  familyType: 'Nuclear Family',
  familyValues: 'Moderate / Cultured',
  nativePlace: 'Lucknow, Uttar Pradesh',

  contactPerson: 'Mr. Ramesh Sharma (Father)',
  primaryPhone: '+91 98765 43210',
  secondaryPhone: '+91 91234 56789',
  email: 'family.contact@example.com',
  address: 'Sector 14, Rohini, New Delhi - 110085',

  photoUrl: null
};

export const INITIAL_MUSLIM_BIODATA_DATA: BiodataData = {
  headerText: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  title: 'ISLAMIC NIKAH BIODATA',
  fullName: 'Mohammed Farhan Ali',
  gender: 'male',
  dob: '12/10/1996',
  birthTime: '08:30 AM',
  birthPlace: 'Hyderabad, Telangana',
  height: '5 ft 11 in (180 cm)',
  complexion: 'Fair',
  bloodGroup: 'O+',
  motherTongue: 'Urdu / English',
  maritalStatus: 'Never Married',
  diet: 'Non-Vegetarian',

  religion: 'Islam',
  sect: 'Sunni (Hanafi)',
  caste: 'Syed / Sheikh',
  subCaste: '',
  gotra: '',
  rashi: '',
  nakshatra: '',
  manglik: '',
  namaz: '5 Times Daily (Regular)',
  roza: 'Keeps Ramadan Fasts',
  quran: 'Fluent Reciter (Tajweed)',

  education: 'B.Tech & M.Tech in Computer Science',
  collegeUniversity: 'Osmania University',
  occupation: 'Working Professional',
  jobTitle: 'Senior Software Engineer',
  companyName: 'MNC Software Corp',
  income: '₹ 20,00,000 / Annum',
  workLocation: 'Hyderabad / Dubai',

  fatherName: 'Mr. Mohammed Rafiq Ali',
  fatherOccupation: 'Businessman',
  motherName: 'Mrs. Parveen Begum',
  motherOccupation: 'Homemaker',
  totalBrothers: '1 (Elder, Married)',
  marriedBrothers: '1',
  totalSisters: '1 (Younger, Unmarried)',
  marriedSisters: '0',
  familyType: 'Nuclear Family',
  familyValues: 'Deen-Practicing / Moderate',
  nativePlace: 'Hyderabad, Telangana',

  contactPerson: 'Mr. Mohammed Rafiq Ali (Father)',
  primaryPhone: '+91 98765 12345',
  secondaryPhone: '+91 91234 56780',
  email: 'family.nikah@example.com',
  address: 'Banjara Hills, Road No 12, Hyderabad - 500034',

  photoUrl: null
};


export const INITIAL_BENGALI_BIODATA_DATA: BiodataData = {
  headerText: '|| শ্রী শ্রী প্রজাপতয়ে নমঃ ||',
  title: 'বিবাহের বায়োডাটা',
  fullName: 'রাহুল মুখার্জী',
  gender: 'male',
  dob: '১৫/০৮/১৯৯৬',
  birthTime: '০৬:৪৫ AM',
  birthPlace: 'কলকাতা, পশ্চিমবঙ্গ',
  height: '৫ ফুট ১০ ইঞ্চি (১৭৮ সেমি)',
  complexion: 'উজ্জ্বল ফর্সা (Fair)',
  bloodGroup: 'B+',
  motherTongue: 'বাংলা (Bengali)',
  maritalStatus: 'অবিবাহিত (Never Married)',
  diet: 'আমিষ (Non-Vegetarian)',

  religion: 'হিন্দু',
  caste: 'ব্রাহ্মণ (কুলীন)',
  subCaste: 'রাঢ়ী',
  gotra: 'শাণ্ডিল্য',
  rashi: 'সিংহ (Leo)',
  nakshatra: 'মঘা (Magha)',
  manglik: 'অমাঙ্গলিক (Non-Manglik)',

  education: 'B.Tech in Computer Science',
  collegeUniversity: 'যাদবপুর বিশ্ববিদ্যালয়',
  occupation: 'চাকরিজীবী (Private Service)',
  jobTitle: 'সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার',
  companyName: 'MNC Tech Firm',
  income: '₹ ১৮,০০,০০০ / বার্ষিক',
  workLocation: 'কলকাতা / বেঙ্গালুরু',

  fatherName: 'শ্রী অমল মুখার্জী',
  fatherOccupation: 'অবসরপ্রাপ্ত সরকারি আধিকারিক',
  motherName: 'শ্রীমতী অঞ্জলি মুখার্জী',
  motherOccupation: 'গৃহিণী (Homemaker)',
  totalBrothers: '১ (বড়, বিবাহিত)',
  marriedBrothers: '১',
  totalSisters: '১ (ছোট, অবিবাহিতা)',
  marriedSisters: '০',
  familyType: 'একান্নবর্তী পরিবার (Nuclear Family)',
  familyValues: 'সংস্কৃতিবান ও মধ্যপন্থী',
  nativePlace: 'বর্ধমান, পশ্চিমবঙ্গ',

  contactPerson: 'শ্রী অমল মুখার্জী (পিতা)',
  primaryPhone: '+91 98765 43210',
  secondaryPhone: '+91 91234 56789',
  email: 'family.contact@example.com',
  address: 'সল্টলেক, সেক্টর ২, কলকাতা - ৭০০০৯১',

  photoUrl: null
};

export const INITIAL_MARATHI_BIODATA_DATA: BiodataData = {
  headerText: '|| श्री गणेशाय नमः ||',
  title: 'विवाह बायोडाटा',
  fullName: 'राहुल रमेश कदम',
  gender: 'male',
  dob: '१५/०८/१९९६',
  birthTime: 'सकाळी ०६:४५',
  birthPlace: 'पुणे, महाराष्ट्र',
  height: '५ फूट १० इंच (१७८ सेमी)',
  complexion: 'गोरा (Fair)',
  bloodGroup: 'B+',
  motherTongue: 'मराठी (Marathi)',
  maritalStatus: 'अविवाहित (Never Married)',
  diet: 'शाकाहारी (Vegetarian)',

  religion: 'हिंदू',
  caste: 'मराठा',
  subCaste: '९६ कुळी',
  gotra: 'कश्यप',
  rashi: 'सिंह (Leo)',
  nakshatra: 'मघा (Magha)',
  manglik: 'निर्दोष / मंगळ नाही',

  education: 'बी.ई (संगणक अभियांत्रिकी)',
  collegeUniversity: 'पुणे विद्यापीठ (SPPU)',
  occupation: 'खाजगी नोकरी (Software Engineer)',
  jobTitle: 'सिनियर सॉफ्टवेअर इंजिनिअर',
  companyName: 'MNC Tech Company',
  income: '₹ १८,००,००० / वार्षिक',
  workLocation: 'हिंजवडी, पुणे / मुंबई',

  fatherName: 'श्री. रमेश कदम',
  fatherOccupation: 'सेवानिवृत्त शासकीय अधिकारी',
  motherName: 'सौ. सुनिता कदम',
  motherOccupation: 'गृहिणी (Homemaker)',
  totalBrothers: '१ (मोठा, विवाहित)',
  marriedBrothers: '१',
  totalSisters: '१ (लहान, अविवाहित)',
  marriedSisters: '०',
  familyType: 'एकत्र कुटुंब (Nuclear Family)',
  familyValues: 'सुसंस्कृत व पुरोगामी',
  nativePlace: 'सातारा, महाराष्ट्र',

  contactPerson: 'श्री. रमेश कदम (वडील)',
  primaryPhone: '+91 98765 43210',
  secondaryPhone: '+91 91234 56789',
  email: 'family.contact@example.com',
  address: 'कोथरुड, पुणे, महाराष्ट्र - ४११०३८',

  photoUrl: null
};

export const INITIAL_HINDU_BIODATA_DATA: BiodataData = {
  headerText: '|| श्री गणेशाय नमः ||',
  title: 'विवाह बायोडाटा',
  fullName: 'राहुल शर्मा',
  gender: 'male',
  dob: '15/08/1996',
  birthTime: '06:45 AM',
  birthPlace: 'नई दिल्ली',
  height: '5 ft 10 in (178 cm)',
  complexion: 'गोरा (Fair)',
  bloodGroup: 'B+',
  motherTongue: 'हिन्दी / English',
  maritalStatus: 'अविवाहित (Never Married)',
  diet: 'शुद्ध शाकाहारी (Vegetarian)',

  religion: 'हिन्दू (सनातन)',
  caste: 'ब्राह्मण',
  subCaste: 'सारस्वत',
  gotra: 'कश्यप',
  rashi: 'सिंह (Leo)',
  nakshatra: 'मघा (Magha)',
  manglik: 'मांगलिक नहीं (Non-Manglik)',

  education: 'B.Tech in Computer Science',
  collegeUniversity: 'दिल्ली विश्वविद्यालय',
  occupation: 'प्राइवेट सर्विस (Software Professional)',
  jobTitle: 'सीनियर सॉफ्टवेयर इंजीनियर',
  companyName: 'MNC Tech Firm',
  income: '₹ 18,00,000 / वार्षिक',
  workLocation: 'गुरुग्राम / नोएडा',

  fatherName: 'श्री रमेश शर्मा',
  fatherOccupation: 'सेवानिवृत्त अधिकारी (Govt. Dept)',
  motherName: 'श्रीमती सुनीता शर्मा',
  motherOccupation: 'गृहणी (Homemaker)',
  totalBrothers: '1 (बड़े, विवाहित)',
  marriedBrothers: '1',
  totalSisters: '1 (छोटी, अविवाहित)',
  marriedSisters: '0',
  familyType: 'एकल परिवार (Nuclear Family)',
  familyValues: 'धार्मिक एवं संस्कारी',
  nativePlace: 'लखनऊ, उत्तर प्रदेश',

  contactPerson: 'श्री रमेश शर्मा (पिता जी)',
  primaryPhone: '+91 98765 43210',
  secondaryPhone: '+91 91234 56789',
  email: 'family.contact@example.com',
  address: 'सेक्टर 14, रोहिणी, नई दिल्ली - 110085',

  photoUrl: null
};