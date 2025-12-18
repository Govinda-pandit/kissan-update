// Mock Data for Kisan Update Application

// Government Schemes (Yojanas)
export const schemes = [
  {
    id: 1,
    name: "PM-KISAN",
    shortDesc: "Prime Minister Kisan Samman Nidhi",
    image: "🌾",
    explanation: "PM-KISAN is a Central Sector scheme with 100% funding by the Government of India. It aims to provide income support to all landholding farmers' families across the country to supplement their financial needs.",
    eligibility: [
      "All landholding farmers' families (with combined landholding in various states) as on 01.02.2019",
      "Must possess valid land records, bank account, and Aadhaar"
    ],
    howToApply: [
      "Visit the official PM-KISAN website (pmkisan.gov.in)",
      "Click on 'Farmer Corner' and select 'New Farmer Registration'",
      "Fill in your landholding details and bank information",
      "Submit the form and get your registration confirmation",
      "Receive ₹6000 annually in three installments"
    ],
    amount: "₹6000 per year (₹2000 per installment)"
  },
  {
    id: 2,
    name: "Pradhan Mantri Fasal Bima Yojana",
    shortDesc: "Crop Insurance Scheme",
    image: "🛡️",
    explanation: "A crop insurance scheme that provides comprehensive coverage for crops from pre-harvest to post-harvest stage against natural calamities, pests, and diseases.",
    eligibility: [
      "All farmers including sharecroppers and tenant farmers",
      "Farmers must have valid Aadhaar, land records, and bank account",
      "Crops listed in the scheme notified by state"
    ],
    howToApply: [
      "Contact your nearest agricultural department office",
      "Submit crop details and land records",
      "Premium will be deducted from PM-KISAN payment if registered",
      "Keep your insurance certificate for claim processing",
      "Report crop losses within 72 hours of loss"
    ],
    amount: "Coverage up to ₹50 lakhs per hectare"
  },
  {
    id: 3,
    name: "Kisan Credit Card",
    shortDesc: "Credit Facility for Farmers",
    image: "💳",
    explanation: "KCC is a specially designed scheme that provides flexible credit at reasonable rates for short and medium-term needs of farmers.",
    eligibility: [
      "Indian citizens who are engaged in agricultural activities",
      "Farmers with valid land records and regular income",
      "Age between 18-75 years"
    ],
    howToApply: [
      "Visit your nearest nationalized or scheduled commercial bank",
      "Present your land records, ID proof, and address proof",
      "Submit KCC application form with income certificate",
      "Complete bank verification process",
      "Credit card will be issued within 30 days"
    ],
    amount: "Up to ₹3 lakhs based on landholding"
  },
  {
    id: 4,
    name: "Paramparagat Krishi Vikas Yojana",
    shortDesc: "Organic Farming Support",
    image: "🍃",
    explanation: "This scheme promotes organic farming through organic certification and production linked incentives. It focuses on sustainable agricultural practices.",
    eligibility: [
      "Farmer groups of minimum 10 farmers",
      "Land must not have used chemical inputs for last 3 years",
      "Farmers willing to adopt organic practices"
    ],
    howToApply: [
      "Form or join a farmer group of 10+ farmers",
      "Contact your block agriculture officer",
      "Submit group details and land records",
      "Receive training on organic farming",
      "Get certification after 18-24 months"
    ],
    amount: "₹50000 per hectare over 3 years"
  },
  {
    id: 5,
    name: "Krishi Sinchayee Yojana",
    shortDesc: "Irrigation Support Scheme",
    image: "💧",
    explanation: "Focused irrigation benefit scheme to provide affordable micro-irrigation systems and crop insurance for improved water use efficiency.",
    eligibility: [
      "Farmers with cultivable land",
      "Land must be accessible for irrigation",
      "No age or education restrictions"
    ],
    howToApply: [
      "Apply through your village Lekhpal or Patwari",
      "Submit land records and identity proof",
      "Get your land verified",
      "Receive subsidy for drip/sprinkler systems",
      "Install system and get reimbursement"
    ],
    amount: "30-80% subsidy on micro-irrigation systems"
  }
];

// Mandi Rates (Market Prices)
export const mandiRates = [
  {
    id: 1,
    crop: "Wheat",
    unit: "Quintal",
    currentPrice: "₹2,150",
    previousPrice: "₹2,100",
    trend: "↑",
    mandi: "Indore Mandi, MP",
    lastUpdated: "Today at 8:00 AM",
    quality: "Good"
  },
  {
    id: 2,
    crop: "Rice",
    unit: "Quintal",
    currentPrice: "₹3,200",
    previousPrice: "₹3,150",
    trend: "↑",
    mandi: "Bijnore Mandi, UP",
    lastUpdated: "Today at 8:30 AM",
    quality: "Premium"
  },
  {
    id: 3,
    crop: "Pulse (Arhar)",
    unit: "Quintal",
    currentPrice: "₹6,800",
    previousPrice: "₹6,750",
    trend: "↓",
    mandi: "Vidisha Mandi, MP",
    lastUpdated: "Today at 9:00 AM",
    quality: "Good"
  },
  {
    id: 4,
    crop: "Cotton",
    unit: "Quintal",
    currentPrice: "₹5,950",
    previousPrice: "₹5,900",
    trend: "↑",
    mandi: "Akola Mandi, MH",
    lastUpdated: "Today at 8:15 AM",
    quality: "Premium"
  },
  {
    id: 5,
    crop: "Sugarcane",
    unit: "Quintal",
    currentPrice: "₹320",
    previousPrice: "₹315",
    trend: "↑",
    mandi: "Balrampur Mandi, UP",
    lastUpdated: "Today at 7:45 AM",
    quality: "Standard"
  },
  {
    id: 6,
    crop: "Maize",
    unit: "Quintal",
    currentPrice: "₹1,950",
    previousPrice: "₹1,900",
    trend: "↑",
    mandi: "Ujjain Mandi, MP",
    lastUpdated: "Today at 8:45 AM",
    quality: "Good"
  }
];

// Crop Cycle Stages with Recommendations
export const cropCycleStages = [
  {
    id: 1,
    stageName: "Sowing (बुवाई)",
    duration: "2-4 weeks",
    description: "Prepare the soil and sow seeds at the right time with proper spacing",
    tips: [
      "Test soil before sowing for nutrient content",
      "Choose seeds certified by agricultural department",
      "Maintain proper row spacing (15-30cm based on crop)",
      "Ensure adequate moisture in soil before sowing"
    ],
    fertilizers: [
      "Basal Dose: 50kg DAP per hectare",
      "25kg Urea per hectare",
      "10 ton FYM (Farm Yard Manure) per hectare"
    ],
    medicines: [
      "Trichoderma for soil health (3kg/hectare)",
      "Pseudomonas for disease prevention"
    ]
  },
  {
    id: 2,
    stageName: "Germination & Growth (अंकुरण)",
    duration: "3-4 weeks",
    description: "Monitor seedling growth and provide adequate water supply",
    tips: [
      "Water the field 2-3 times per week",
      "Thin out weak seedlings after 3-4 weeks",
      "Ensure good drainage to prevent waterlogging",
      "Monitor for pests and diseases"
    ],
    fertilizers: [
      "First Irrigation: With 30kg Urea per hectare",
      "Sulphur application for nutrient enhancement"
    ],
    medicines: [
      "Neem Oil spray (3%) for pest control",
      "Bordeaux Mixture (1%) for fungal prevention"
    ]
  },
  {
    id: 3,
    stageName: "Irrigation & Development (सिंचाई)",
    duration: "4-6 weeks",
    description: "Maintain optimal moisture levels for vegetative growth",
    tips: [
      "Provide 3-4 irrigations during growing season",
      "Water deeply but infrequently",
      "Use mulching to retain soil moisture",
      "Check for yellowing or stunted growth"
    ],
    fertilizers: [
      "Second Irrigation: 30kg Urea per hectare",
      "Potassium Nitrate (10kg/hectare) for plant vigor"
    ],
    medicines: [
      "Spinosad (0.018%) for caterpillar control",
      "Copper Hydroxide (0.3%) for leaf diseases"
    ]
  },
  {
    id: 4,
    stageName: "Flowering & Fertilizing (खाद डालना)",
    duration: "3-4 weeks",
    description: "Critical stage for nutrient application and pest management",
    tips: [
      "Apply nutrients at flowering stage",
      "Ensure proper calcium and boron levels",
      "Prevent blossom end rot with adequate irrigation",
      "Watch for pest infestations"
    ],
    fertilizers: [
      "NPK (12:32:16) - 50kg per hectare",
      "Zinc Sulphate (25kg/hectare) for grain quality",
      "Boron (2kg/hectare) for seed development"
    ],
    medicines: [
      "Thiamethoxam (0.025%) for sucking insects",
      "Mancozeb (0.2%) for fungal control"
    ]
  },
  {
    id: 5,
    stageName: "Harvesting (कटाई)",
    duration: "2-3 weeks",
    description: "Harvest at optimal maturity for maximum yield and quality",
    tips: [
      "Harvest when 80% of grains are mature",
      "Cut at ground level for maximum yield",
      "Bundle and stack for drying",
      "Prevent post-harvest losses"
    ],
    fertilizers: [
      "No fertilizer application needed at this stage"
    ],
    medicines: [
      "Use drying racks to prevent moisture and pest damage"
    ]
  }
];

// Crop Recommendations by Soil Type
export const soilTestingGuide = [
  {
    title: "Self Soil Testing - Basic Steps",
    steps: [
      "Sample collection: Collect soil samples from 5-6 different spots in your field using a auger or spade",
      "Depth: Take samples 15-20cm deep (6-8 inches)",
      "Mix thoroughly: Combine all samples and mix well to get representative sample",
      "Quantity: Take 500-1000g of mixed soil sample",
      "Dry the sample: Spread on clean paper and dry in shade for 2-3 days",
      "Store safely: Keep in clean bag with field details written clearly"
    ]
  },
  {
    title: "What Soil pH Means",
    steps: [
      "pH 6.0-6.8: Ideal for most crops",
      "pH below 6.0: Acidic soil - Add lime for adjustment",
      "pH above 7.5: Alkaline soil - Add sulfur for adjustment",
      "Testing method: Use simple pH testing kits from agri-shops (₹50-100)"
    ]
  },
  {
    title: "Nutrient Deficiency Signs",
    steps: [
      "Nitrogen deficiency: Leaves turn yellow, slow growth",
      "Phosphorus deficiency: Purple/reddish color in leaves, delayed maturity",
      "Potassium deficiency: Brown edges on leaves, weak stems",
      "Action: Send soil samples to government lab for complete analysis"
    ]
  }
];

// AI Bot Common Queries and Responses
export const botResponses = {
  "Soil testing kaise karein?": "आप अपनी मिट्टी का परीक्षण दो तरीकों से कर सकते हैं: 1) स्वयं परीक्षण किट से (₹50-100 में उपलब्ध), 2) सरकारी प्रयोगशाला में (निःशुल्क/कम खर्च)। आपको अपने खेत के 5-6 अलग-अलग स्थानों से 15-20cm गहराई पर मिट्टी लेनी चाहिए और उन्हें अच्छी तरह मिलाना चाहिए।",
  
  "Best fertilizer for Wheat?": "गेहूं के लिए अनुशंसित खाद: पहली सिंचाई से पहले 50kg DAP + 25kg यूरिया प्रति हेक्टेयर, दूसरी सिंचाई में 30kg यूरिया। कुल 10 टन गोबर/कम्पोस्ट प्रति हेक्टेयर। जिंक सल्फेट 25kg/हेक्टेयर अनाज की गुणवत्ता के लिए जरूरी है।",
  
  "Irrigation frequency for Rice?": "धान के लिए सिंचाई: बुवाई के समय खेत में 5cm पानी, फिर हर 5-7 दिन बाद 5cm पानी दें। कुल 10-12 सिंचाइयां गर्मी के मौसम में। सर्दी में 8-10 सिंचाइयां पर्याप्त हैं। कटाई से 15 दिन पहले पानी देना बंद कर दें।",
  
  "Pest management without chemicals?": "रासायनिक कीटनाशकों के बिना: 1) नीम तेल 3% का छिड़काव 15 दिन के अंतराल पर, 2) ट्राइकोडर्मा लागू करें, 3) फेरोमोन जाल लगाएं, 4) पीले स्टिकी ट्रैप से कीटों को पकड़ें, 5) लाभकारी कीड़े जारी करें।",
  
  "Subsidy on micro-irrigation?": "सूक्ष्म सिंचाई पर 30-80% सब्सिडी उपलब्ध है। ड्रिप सिस्टम के लिए 70% तक सब्सिडी। आवेदन अपने ब्लॉक कृषि अधिकारी या तहसील कार्यालय में करें। आवश्यक दस्तावेज: जमीन की पटवारी, आधार कार्ड, बैंक विवरण।",
  
  "PM-KISAN payment status?": "PM-KISAN की स्थिति जांचने के लिए pmkisan.gov.in पर जाएं। 'Farmer Corner' में अपना आधार नंबर या खाता संख्या दर्ज करें। आप SMS के माध्यम से भी स्थिति जान सकते हैं। वर्ष में तीन किश्तें (अप्रैल, अगस्त, दिसंबर) में ₹2000 प्राप्त होती हैं।",
  
  "Crop rotation benefits?": "फसल चक्र से लाभ: 1) मिट्टी की उर्वरता बढ़ती है, 2) कीट और रोग कम होते हैं, 3) रसायनों की खपत कम होती है, 4) उपज में वृद्धि, 5) मिट्टी में नाइट्रोजन संरक्षण (दलहन लगाने से)। 3 साल का अच्छा चक्र: गेहूं-दलहन-तिलहन।"
};

// Nearby Services Mock Data
export const nearbyServices = {
  stores: [
    {
      id: 1,
      name: "Maharaja Agricultural Store",
      type: "Fertilizer & Medicine",
      distance: "2.5 km",
      address: "Opposite Gram Panchayat, Village Center",
      phone: "+91-94XXXX1234",
      openTime: "7:00 AM",
      closeTime: "8:00 PM",
      products: ["Urea", "DAP", "Seeds", "Pesticides", "Fungicides"]
    },
    {
      id: 2,
      name: "Green Field Supply Co.",
      type: "Fertilizer & Seeds",
      distance: "4.2 km",
      address: "Main Market Road, Town Area",
      phone: "+91-94XXXX5678",
      openTime: "6:00 AM",
      closeTime: "10:00 PM",
      products: ["All Fertilizers", "Certified Seeds", "Micronutrients", "Biofertilizers"]
    },
    {
      id: 3,
      name: "Kisan Medicine Center",
      type: "Pesticides & Insecticides",
      distance: "3.1 km",
      address: "Industrial Area, Near Highway",
      phone: "+91-94XXXX9012",
      openTime: "8:00 AM",
      closeTime: "6:00 PM",
      products: ["Insecticides", "Fungicides", "Herbicides", "Plant Growth Regulators"]
    }
  ],
  soilTestingCenters: [
    {
      id: 1,
      name: "Government Soil Testing Lab",
      distance: "5.0 km",
      address: "Block Office, Agricultural Department",
      phone: "+91-XXXX-200100",
      cost: "Free / ₹100",
      processingTime: "7-10 days",
      services: ["Full Soil Analysis", "Nutrient Status", "pH Testing", "Organic Matter"]
    },
    {
      id: 2,
      name: "Private Agricultural Lab",
      distance: "6.5 km",
      address: "Business Complex, City Center",
      phone: "+91-94XXXX3456",
      cost: "₹500-1000",
      processingTime: "3-5 days",
      services: ["Advanced Analysis", "Quick Results", "Online Recommendations"]
    }
  ]
};

// Weather Mock Data
export const weatherData = {
  currentLocation: "Indore, Madhya Pradesh",
  temperature: "28°C",
  condition: "Partly Cloudy",
  humidity: "65%",
  windSpeed: "12 km/h",
  rainfall: "0mm",
  forecast: [
    { day: "Tomorrow", high: "30°C", low: "20°C", condition: "Sunny" },
    { day: "Day After", high: "29°C", low: "19°C", condition: "Partly Cloudy" }
  ]
};

// Login Demo Credentials
export const demoCredentials = {
  username: "farmer@kisan",
  password: "Kisan@123",
  name: "राज कुमार (Raj Kumar)"
};

// Fasal Bima (Insurance) Details
export const insuranceInfo = {
  title: "Pradhan Mantri Fasal Bima Yojana",
  coverage: "Comprehensive coverage from pre-harvest to post-harvest stage",
  crops: ["Wheat", "Rice", "Cotton", "Pulses", "Oilseeds", "Sugarcane"],
  premium: "2% of sum insured for Kharif, 1.5% for Rabi, 5% for Annual crops",
  claimProcess: [
    "Report loss within 72 hours to insurance agent/bank",
    "Provide land records and crop photos",
    "Government officials will assess loss",
    "Claim amount credited to your bank account within 30 days"
  ]
};

export default {
  schemes,
  mandiRates,
  cropCycleStages,
  soilTestingGuide,
  botResponses,
  nearbyServices,
  weatherData,
  demoCredentials,
  insuranceInfo
};
