# 🌾 Kisan Update - Feature Documentation

## Complete Feature List & Implementation Details

---

## 📋 Table of Contents

1. [Authentication System](#authentication-system)
2. [Home/Dashboard](#homedashboard)
3. [Government Schemes](#government-schemes)
4. [Mandi Rates (Market Prices)](#mandi-rates)
5. [Crop Cycle Guide](#crop-cycle-guide)
6. [AI Kisaan Bot](#ai-kisaan-bot)
7. [Services Near Me](#services-near-me)
8. [Navigation & UI](#navigation--ui)

---

## Authentication System

**File:** `src/pages/Login.js`

### Features
- ✅ Dual mode: Login & Sign Up
- ✅ Email/Username validation
- ✅ Password strength validation
- ✅ Form error handling
- ✅ Demo credentials built-in
- ✅ localStorage persistence
- ✅ Redirect on successful login

### Demo Credentials
```
Email: farmer@kisan
Password: Kisan@123
```

### Login Flow
```
User enters credentials
        ↓
Validation against demoCredentials
        ↓
Success: Set isLoggedIn = true, save to localStorage, redirect to /
        ↓
Failure: Show error message, stay on login page
```

### Sign Up Flow
- Accepts: Name, Email, Phone, Password
- Validates all fields required
- Confirms password match
- Currently simulates registration (no backend)
- Logs user in after successful signup

### Security Features (Current)
- Password field uses `type="password"`
- Form validation before submission
- Error messages for invalid input

### Future Security Enhancements
- Backend authentication API
- JWT token storage
- Refresh token mechanism
- 2FA/OTP verification
- Password reset flow
- Email verification

---

## Home/Dashboard

**File:** `src/pages/Home.js`

### Hero Section
- **Title:** "नमस्ते Kisan Update" (Bilingual)
- **Tagline:** "Tech se Tarakki" (Technology for Progress)
- **CTA Buttons:** Explore Yojanas, Check Mandi Rates
- **Visual:** Animated leaf illustration with gradient background

### Weather & Location Card
- **Location Display:** City and State (mock data: Indore, Madhya Pradesh)
- **Current Weather:** Temperature, condition, humidity, wind speed
- **3-Day Forecast:** Daily high/low and weather condition
- **Data Source:** Mock data from `weatherData` in mockData.js

### Features Showcase (4 Cards)
1. **Real-time Rates** - Mandi price tracking
2. **Instant Support** - AI Bot 24/7
3. **Government Schemes** - Current yojanas
4. **Crop Guide** - Seasonal guidance

### Popular Schemes Section
- **Preview:** 3 most important schemes
- **Cards:** SchemeCard component with benefits
- **Action:** "View All" link to full schemes page

### Statistics Section
- 50+ Government Schemes
- 1000+ Crops Tracked
- 500+ Markets Covered
- 100K+ Active Farmers

### Call-to-Action Section (Non-logged users)
- Headline: "Ready to Transform Your Farming?"
- Subtext: Benefits overview
- Button: "Get Started Now" → `/login`

---

## Government Schemes

**File:** `src/pages/Schemes.js`

### Features

#### 1. Scheme List View
- **Display:** Grid layout (1 column mobile, 2 desktop, 3 wide screens)
- **Cards:** SchemeCard component with:
  - Scheme icon/emoji
  - Name and short description
  - Benefit amount highlight
  - Click to view details

#### 2. Detailed Scheme View
- **Header:** Name, icon, short description
- **Benefit Box:** Highlighted amount/benefit
- **Four Main Sections:**

##### A. Deep Explanation
- Comprehensive description
- Eligibility overview
- Purpose and impact
- Icon: BookOpen (blue)

##### B. Eligibility Criteria
- Bulleted list of requirements
- Age, land, and document requirements
- Checkmark icons
- Icon: CheckCircle (green)

##### C. How to Apply
- Step-by-step instructions (numbered)
- Online and offline options
- Document requirements
- Processing time
- Icon: ClipboardList (orange)

##### D. Apply Button
- Direct application link
- Gradient background
- Full-width CTA

#### 3. Sidebar Features
- **Filter by Type:** Income Support, Insurance, Credit, Organic, Irrigation
- **FAQ Section:** Common questions about schemes
- **Contact Support:** Direct support button
- **Quick Help:** Tips for application

### Sample Schemes Included

| Scheme | Type | Benefit | Eligibility |
|--------|------|---------|-------------|
| PM-KISAN | Income Support | ₹6,000/year | Landholding farmers |
| Fasal Bima | Insurance | ₹50L coverage | Registered farmers |
| Kisan Credit Card | Credit | ₹3L limit | Age 18-75 |
| Paramparagat Krishi | Organic | ₹50K/hectare | 10+ farmer groups |
| Krishi Sinchayee | Irrigation | 30-80% subsidy | Any farmer |

### Interactivity
- Click card → Show full details
- Back button → Return to list
- Filter buttons → Active state highlighting
- Expandable FAQ items

### Data Source
All scheme data from `schemes` array in `mockData.js`

---

## Mandi Rates

**File:** `src/pages/MandiRates.js`

### Main Display Features

#### 1. Rate Cards Grid
- **Layout:** 3 columns (responsive)
- **Per Card Shows:**
  - Crop name (large)
  - Current price (prominent)
  - Price trend (↑/↓ with color)
  - Previous price
  - Mandi name and location
  - Quality indicator
  - Last updated timestamp
  - Details button

#### 2. Price Trend Indicator
- **↑ Trending Up:** Green color (good for sellers)
- **↓ Trending Down:** Red color (may indicate lower prices)
- Icon changes based on trend

#### 3. Filter Bar
- **Location:** Current location display with icon
- **Quality Filters:** All, Good, Premium, Standard
- **Additional Filters:** Button for advanced filtering
- Active filter highlighted in orange

#### 4. Detailed View Modal
- **Header:** Crop name, location
- **Price Comparison:** Current vs Previous
- **Market Details:** Mandi, quality, last updated
- **Market Insights:** Analysis based on trend
- **Tips for Sellers:** 
  - Best selling times
  - Multi-mandi comparison
  - Quality grading importance
  - Commission agent advice
- **Close Button:** Return to list

### Sample Crops Tracked

| Crop | Current | Previous | Trend | Quality |
|------|---------|----------|-------|---------|
| Wheat | ₹2,150 | ₹2,100 | ↑ | Good |
| Rice | ₹3,200 | ₹3,150 | ↑ | Premium |
| Pulse (Arhar) | ₹6,800 | ₹6,750 | ↓ | Good |
| Cotton | ₹5,950 | ₹5,900 | ↑ | Premium |
| Sugarcane | ₹320 | ₹315 | ↑ | Standard |
| Maize | ₹1,950 | ₹1,900 | ↑ | Good |

### Information Section
- **Real-time Tracking:** Hourly updates
- **Multiple Mandis:** Compare across markets
- **Smart Alerts:** Price notifications (future feature)

### Data Source
`mandiRates` array in `mockData.js`

### Future Enhancements
- Real API integration with government mandi data
- Historical price charts
- Crop prediction analytics
- SMS/Email price alerts
- Multiple region support

---

## Crop Cycle Guide

**File:** `src/pages/CropGuide.js`

### Interactive Timeline

#### 5 Stages of Crop Cycle

##### 1. **Sowing (बुवाई)** - 2-4 weeks
- **Focus:** Soil preparation, seed selection
- **Tips:**
  - Soil testing before sowing
  - Certified seed selection
  - Proper row spacing (15-30cm)
  - Adequate soil moisture
- **Fertilizers:**
  - 50kg DAP/hectare (basal)
  - 25kg Urea/hectare
  - 10 ton FYM/hectare
- **Medicines:** Trichoderma, Pseudomonas
- **Farmer Bot Queries:** Related farming questions

##### 2. **Germination & Growth (अंकुरण)** - 3-4 weeks
- **Focus:** Seedling monitoring, weed management
- **Tips:**
  - Water 2-3 times/week
  - Thin weak seedlings
  - Ensure good drainage
  - Monitor for pests/diseases
- **Fertilizers:**
  - 30kg Urea (1st irrigation)
  - Sulfur application
- **Medicines:** Neem Oil (3%), Bordeaux Mixture (1%)

##### 3. **Irrigation & Development (सिंचाई)** - 4-6 weeks
- **Focus:** Vegetative growth, moisture maintenance
- **Tips:**
  - 3-4 irrigations during season
  - Deep but infrequent watering
  - Mulching for moisture retention
  - Check for yellowing/stunting
- **Fertilizers:**
  - 30kg Urea (2nd irrigation)
  - Potassium Nitrate (10kg/hectare)
- **Medicines:** Spinosad (0.018%), Copper Hydroxide (0.3%)

##### 4. **Flowering & Fertilizing (खाद डालना)** - 3-4 weeks
- **Focus:** Nutrient application, pest management
- **Tips:**
  - Critical nutrient application stage
  - Calcium and boron for grain health
  - Prevent blossom end rot
  - Intensive pest monitoring
- **Fertilizers:**
  - NPK 12:32:16 (50kg/hectare)
  - Zinc Sulphate (25kg/hectare)
  - Boron (2kg/hectare)
- **Medicines:** Thiamethoxam (0.025%), Mancozeb (0.2%)

##### 5. **Harvesting (कटाई)** - 2-3 weeks
- **Focus:** Optimal maturity, yield maximization
- **Tips:**
  - Harvest at 80% maturity
  - Ground-level cutting
  - Proper drying and stacking
  - Post-harvest loss prevention
- **Fertilizers:** None
- **Medicines:** Drying rack usage

### Interactive Features

#### Timeline Navigation
- **Vertical Timeline:** Visual representation of 5 stages
- **Numbered Dots:** Stage indicators (1-5)
- **Connecting Lines:** Shows progression
- **Click Any Stage:** Load detailed information
- **Active Highlighting:** Current stage emphasized

#### Stage Details Panel
- **Large Stage Name:** With English and Hindi
- **Duration:** Time required for this stage
- **Description:** What happens during this period

#### Information Cards
1. **Tips Card (Blue)** - Key farming practices
2. **Fertilizers Card (Green)** - Specific recommendations with doses
3. **Medicines Card (Orange)** - Pest management chemicals
4. **Comparison Table:** All stages in one view

#### Sidebar Features
- **Progress Bar:** Visual completion percentage
- **Suggested Crops:** Related crops for this season
- **Fertilizer Calculator:** Estimates needs for your field size
- **Next Stage Preview:** What comes next

### Crop Comparison Table
- **All Stages:** Complete lifecycle overview
- **Columns:** Stage, Duration, Focus, Cost Range
- **Sortable:** Click headers to sort
- **Export Ready:** Can be printed or saved

### Data Source
`cropCycleStages` array in `mockData.js` with 5 stages

### Usage
1. Select a stage from timeline
2. Review tips and recommendations
3. Use fertilizer calculator for exact amounts
4. Cross-reference with current date/season
5. Proceed to next stage when ready

---

## AI Kisaan Bot

**File:** `src/components/AISidebar.js`

### UI Components

#### Chat Widget
- **Floating Button:** Green gradient, pulsing animation
- **Position:** Bottom-right corner (fixed)
- **Icon:** MessageCircle from Lucide React

#### Chat Window
- **Size:** Full screen on mobile, 384px on desktop
- **Header:** Bot profile with "Kisaan Mitra" title
- **Messages Area:** Scrollable conversation history
- **Input Field:** Text input with send button
- **Responsive:** Mobile-optimized layout

### Chat Features

#### Message Display
- **User Messages:** 
  - Right-aligned
  - Green background (kisan-green-600)
  - White text
  - Timestamp
- **Bot Messages:**
  - Left-aligned
  - White background with green border
  - Gray text
  - Timestamp

#### Message Types
1. **Welcome Message:** Bilingual greeting
2. **User Query:** English or Hindi text
3. **Bot Response:** Detailed answer from database
4. **Suggested Queries:** Quick-select buttons

#### Suggested Queries (Initial)
```
1. "Soil testing kaise karein?"
2. "Best fertilizer for Wheat?"
3. "Irrigation frequency for Rice?"
4. "Pest management without chemicals?"
```

### Bot Knowledge Base

#### Sample Queries & Responses

**Query:** "Soil testing kaise karein?"
**Response:** Hindi explanation about soil sample collection, depth (15-20cm), mixing, drying, and storage procedures.

**Query:** "Best fertilizer for Wheat?"
**Response:** Specific fertilizer recommendations with quantities per hectare (DAP, Urea, Zinc Sulphate, etc.)

**Query:** "Irrigation frequency for Rice?"
**Response:** Details about water depth (5cm), irrigation interval (5-7 days), seasonal variations, and harvest timing.

**Query:** "Pest management without chemicals?"
**Response:** Organic methods like Neem oil, Trichoderma, pheromone traps, yellow sticky traps, beneficial insects.

**Query:** "Subsidy on micro-irrigation?"
**Response:** Information about 30-80% subsidy, application process, required documents.

**Query:** "PM-KISAN payment status?"
**Response:** Guidance on checking status at pmkisan.gov.in, SMS method, installment details.

**Query:** "Crop rotation benefits?"
**Response:** Benefits of crop rotation, soil health, pest control, nutrient conservation, recommended 3-year cycle.

### Features
- ✅ 24/7 availability
- ✅ Bilingual support (English + Hindi)
- ✅ Quick suggested queries
- ✅ Message history display
- ✅ Typing feedback
- ✅ Friendly avatar representation (🤖)
- ✅ Responsive design

### Technical Implementation
- **State Management:** useState for messages, input, visibility
- **Message Simulation:** setTimeout for bot response delay
- **Query Matching:** Direct key lookup in botResponses object
- **Fallback Response:** Generic message if query not found

### Data Source
`botResponses` object in `mockData.js`

### Future Enhancements
- Real AI API integration (ChatGPT, etc.)
- Image recognition for crop diseases
- Multi-language support (10+ languages)
- Voice input/output
- Conversation history persistence
- User preference learning
- Integration with other services

---

## Services Near Me

**File:** `src/pages/NearMe.js`

### Three Tab Interface

### Tab 1: Nearby Stores

#### Store Card Features
- **Store Name & Type:** Prominent display
- **Distance:** Visual distance badge
- **Location:** Complete address
- **Contact:** Clickable phone number
- **Operating Hours:** Open/close times
- **Products:** Badges showing available items

#### Sample Stores

##### 1. Maharaja Agricultural Store
- **Type:** Fertilizer & Medicine
- **Distance:** 2.5 km
- **Hours:** 7 AM - 8 PM
- **Products:** Urea, DAP, Seeds, Pesticides, Fungicides
- **Phone:** +91-94XXXX1234

##### 2. Green Field Supply Co.
- **Type:** Fertilizer & Seeds
- **Distance:** 4.2 km
- **Hours:** 6 AM - 10 PM
- **Products:** All Fertilizers, Certified Seeds, Micronutrients, Biofertilizers
- **Phone:** +91-94XXXX5678

##### 3. Kisan Medicine Center
- **Type:** Pesticides & Insecticides
- **Distance:** 3.1 km
- **Hours:** 8 AM - 6 PM
- **Products:** Insecticides, Fungicides, Herbicides, PGRs
- **Phone:** +91-94XXXX9012

#### Store Card Actions
- **Get Directions:** Integration with Google Maps (future)
- **Call Now:** Direct phone dialing

### Tab 2: Soil Testing Labs

#### Lab Card Features
- **Lab Name:** Government or private facility
- **Distance:** Kilometer display
- **Address:** Complete location
- **Cost:** Free, ₹100, ₹500-1000 range
- **Processing Time:** 3-10 days
- **Services:** Available test types

#### Sample Labs

##### 1. Government Soil Testing Lab
- **Type:** Government facility
- **Distance:** 5.0 km
- **Cost:** Free / ₹100
- **Time:** 7-10 days
- **Services:** Full analysis, nutrient status, pH, organic matter
- **Phone:** +91-XXXX-200100

##### 2. Private Agricultural Lab
- **Type:** Private facility
- **Distance:** 6.5 km
- **Cost:** ₹500-1000
- **Time:** 3-5 days (faster)
- **Services:** Advanced analysis, quick results, online recommendations
- **Phone:** +91-94XXXX3456

#### Lab Card Actions
- **Book Test:** Scheduling interface (future)
- **Call:** Direct contact

### Tab 3: Self Testing Guide

#### Expandable Guide Sections

##### 1. Self Soil Testing - Basic Steps
1. Sample collection from 5-6 spots
2. Depth: 15-20cm (6-8 inches)
3. Mix thoroughly
4. Quantity: 500-1000g
5. Dry in shade for 2-3 days
6. Store in clean labeled bag

##### 2. What Soil pH Means
- pH 6.0-6.8: Ideal for most crops
- pH below 6.0: Acidic - add lime
- pH above 7.5: Alkaline - add sulfur
- Testing method: Simple kits (₹50-100)

##### 3. Nutrient Deficiency Signs
- **N deficiency:** Yellow leaves, slow growth
- **P deficiency:** Purple/red leaves, delayed maturity
- **K deficiency:** Brown edges, weak stems
- **Action:** Send samples to government lab

#### Interactive Features
- **Expandable Sections:** Click to reveal steps
- **Numbered Steps:** Clear instructions (1-6)
- **Tips Box:** Important reminders
  - Take samples when moist, not waterlogged
  - Use clean tools
  - Store in clean bags
  - Send within 1-2 days
  - Get full report analysis

### Shared Features

#### Location Header
- Current location display
- Region information
- Customizable radius (future)

#### Filter/Sort Options
- By distance
- By type
- By rating (future)
- By cost (future)

### Interactive Map Placeholder
- Full-width map area
- Location pins
- Coming soon message
- Placeholder for future Google Maps integration

### Data Source
`nearbyServices` object in `mockData.js`:
- `nearbyServices.stores` - Array of store objects
- `nearbyServices.soilTestingCenters` - Array of lab objects
- `soilTestingGuide` - Array of guide steps

### Functionality
- Tab switching with active state
- Expandable sections in guides
- Click-to-call phone numbers
- Distance-based card positioning
- Responsive grid layout

### Future Enhancements
- Real Google Maps integration
- GPS location tracking
- Ratings and reviews
- Real-time availability
- Online booking system
- Payment integration

---

## Navigation & UI

### Navbar Component

**File:** `src/components/Navbar.js`

#### Desktop Navigation
- **Logo Section:** Leaf icon + "Kisan Update" branding
- **Menu Items:** Home, Yojana, Mandi Bhav, Fasal Seva, Services
- **Auth Buttons:** Login or Logout
- **Style:** Sticky top position, white background, green underline on hover

#### Mobile Navigation
- **Hamburger Menu:** Visible on screens < 768px
- **Responsive Menu:** Dropdown with all nav items
- **Full-width Buttons:** Mobile-optimized spacing
- **X Icon:** Close menu button

#### Features
- **Active Link Styling:** Underline indicates current page
- **Smooth Transitions:** Hover effects on all elements
- **Responsive Design:** Breaks at md (768px)
- **Brand Logo:** Custom green leaf + orange dot design
- **Dual-color Text:** "Kisan" in green, "Update" in orange

### Footer Component

**File:** `src/components/Footer.js`

#### Footer Sections
1. **About:** Description of Kisan Update mission
2. **Quick Links:** Navigation to main pages
3. **Resources:** Helpful content links
4. **Social Media:** Facebook, Twitter, LinkedIn icons
5. **Contact:** Email, phone, location info

#### Features
- Dark gray background (#111827)
- White text for contrast
- 4-column grid (responsive)
- Copyright year (auto-updated)
- Social media links
- Beautiful hover effects

### Components Used Throughout

#### SchemeCard Component
- Reusable card for scheme display
- Shows: Icon, name, description, benefit
- Click handler for detail view
- Border-left accent color
- Hover shadow effect

#### WeatherCard Component
- Location card (green gradient)
- Weather card (orange gradient)
- Current conditions display
- 3-day forecast
- Weather icons

### Color System Implementation

#### Tailwind Configuration
- Custom theme in `tailwind.config.js`
- kisan-green: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900
- kisan-orange: Same scale
- Extended spacing and fonts

#### CSS Custom Classes
- `.kisan-button` - Green CTA button
- `.kisan-button-secondary` - Outlined green
- `.kisan-button-orange` - Orange button
- `.kisan-card` - Reusable card styles
- `.text-shadow` - Text shadow utility
- `.gradient-text` - Green-to-orange gradient

### Animations & Effects
- **Fade In:** `.animate-fadeIn` - Smooth entrance
- **Slide In:** `.animate-slideIn` - Left slide
- **Pulse:** `.animate-pulse` - Pulsing effect (chat button)
- **Hover Effects:** Shadow, color, scale transitions
- **Transition Duration:** 0.3s standard

### Responsive Design Breakpoints
- **Mobile:** < 640px (sm)
- **Tablet:** 640-1024px (md)
- **Desktop:** 1024px+ (lg)
- All components designed mobile-first

---

## 📊 Data Flow Diagram

```
App.js (Main)
├── BrowserRouter (React Router)
├── Navbar (always visible when logged in)
├── AISidebar (floating chat)
├── Routes
│   ├── /login → Login.js
│   ├── / → Home.js
│   ├── /schemes → Schemes.js
│   ├── /mandi-rates → MandiRates.js
│   ├── /crop-guide → CropGuide.js
│   └── /services → NearMe.js
├── Footer (always visible when logged in)
└── mockData.js (Centralized data source)
    ├── schemes[]
    ├── mandiRates[]
    ├── cropCycleStages[]
    ├── nearbyServices{}
    ├── botResponses{}
    ├── weatherData{}
    └── demoCredentials{}
```

---

## 🎯 State Management

### Global States (App.js)
- `isLoggedIn` - Boolean, controls UI visibility
- Persisted to localStorage
- Updated on login/logout

### Local States (per component)
- Login.js: Form data, errors, mode (login/signup)
- Home.js: Navigation state
- Schemes.js: Selected scheme, expanded sections
- MandiRates.js: Selected crop, filter type
- CropGuide.js: Selected stage
- NearMe.js: Active tab, expanded guides
- AISidebar.js: Messages array, input value, suggestions visibility

### Data Flow
```
User Input → Component State → Re-render → Display Update
```

---

## 🔄 Integration Points

### Ready for Backend Integration
1. **Authentication:** Replace login validation with API call
2. **Mandi Rates:** Connect to government mandi data API
3. **Weather:** Integrate OpenWeather or similar API
4. **Schemes:** Link to official scheme pages
5. **Geolocation:** Use browser Geolocation API for real location
6. **User Data:** Store preferences in user database
7. **AI Bot:** Connect to real AI/ML service

### API Endpoint Examples (Future)
```
POST /api/auth/login
GET /api/schemes
GET /api/mandi-rates?crop=wheat&location=indore
GET /api/weather?lat=latitude&lng=longitude
POST /api/ai-chat
GET /api/services/near-me?lat=lat&lng=lng
```

---

## 🎓 Component Hierarchy

```
App.js
├── <BrowserRouter>
│   ├── Navbar
│   │   ├── Logo Link
│   │   ├── NavLink (multiple)
│   │   └── Auth Buttons
│   ├── Routes
│   │   ├── Login
│   │   │   ├── Form (Email, Password)
│   │   │   └── Toggle (Login/Signup)
│   │   ├── Home
│   │   │   ├── Hero Section
│   │   │   ├── WeatherCard
│   │   │   │   ├── Location Card
│   │   │   │   └── Weather Card
│   │   │   ├── Features Grid
│   │   │   ├── Schemes Preview
│   │   │   │   └── SchemeCard (×3)
│   │   │   └── CTA Section
│   │   ├── Schemes
│   │   │   ├── Scheme List
│   │   │   │   └── SchemeCard (×5)
│   │   │   └── Scheme Details
│   │   │       ├── Explanation
│   │   │       ├── Eligibility
│   │   │       ├── How to Apply
│   │   │       └── Apply Button
│   │   ├── MandiRates
│   │   │   ├── Filter Bar
│   │   │   ├── Rate Cards Grid
│   │   │   └── Detail Modal
│   │   ├── CropGuide
│   │   │   ├── Timeline
│   │   │   ├── Stage Details
│   │   │   └── Sidebar Features
│   │   └── NearMe
│   │       ├── Tabs (Stores, Labs, Guide)
│   │       ├── Service Cards
│   │       └── Map Placeholder
│   ├── Footer
│   │   ├── About Section
│   │   ├── Links Grid
│   │   ├── Social Icons
│   │   └── Copyright
│   └── AISidebar
│       ├── Chat Button
│       └── Chat Window
│           ├── Header
│           ├── Messages
│           ├── Suggestions
│           └── Input Area
└── mockData.js (Imported by all pages)
```

---

This comprehensive feature documentation covers all aspects of the Kisan Update application. Each feature is designed to be user-friendly, mobile-responsive, and easy to extend with real backend integration.

**Version:** 1.0.0
**Last Updated:** December 2024
