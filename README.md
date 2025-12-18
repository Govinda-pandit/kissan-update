# 🌾 Kisan Update - Agricultural Technology Platform

A comprehensive React.js web application empowering Indian farmers with real-time market rates, government schemes, crop guidance, and AI-powered farming assistance.

**Tagline:** Tech se Tarakki - Technology for Progress

---

## 🎯 Project Overview

Kisan Update is a modern, mobile-responsive agricultural platform designed specifically for Indian farmers. It combines government scheme information, real-time mandi rates, crop cycle guidance, and an AI farming assistant to help farmers make informed decisions.

### Key Features

✨ **Authentication** - Secure Login/Signup for farmers
🏡 **Home Dashboard** - Real-time weather, location, and quick access to all services
📋 **Government Schemes (Yojana)** - Complete list of PM-KISAN, Fasal Bima, and other schemes
📊 **Mandi Bhav** - Live market rates for wheat, rice, pulses, and other crops
🌱 **Fasal Seva** - Detailed crop cycle timeline with fertilizer and medicine recommendations
🤖 **AI Kisaan Bot** - 24/7 chatbot for farming queries
📍 **Services Near Me** - Find fertilizer stores, soil testing labs, and agricultural services

---

## 🛠️ Tech Stack

- **Frontend:** React.js 18
- **Styling:** Tailwind CSS 3
- **Routing:** React Router DOM v6
- **Icons:** Lucide React
- **State Management:** React Hooks (useState, useEffect)
- **Storage:** LocalStorage for user sessions

---

## 📁 Project Structure

```
kisan-update/
├── src/
│   ├── components/
│   │   ├── Navbar.js              (Navigation bar with logo)
│   │   ├── Footer.js              (Footer with links & social media)
│   │   ├── WeatherCard.js         (Location & weather display)
│   │   ├── SchemeCard.js          (Reusable scheme card component)
│   │   └── AISidebar.js           (AI Kisaan Bot chat interface)
│   ├── pages/
│   │   ├── Login.js               (Login/Signup page)
│   │   ├── Home.js                (Hero section & dashboard)
│   │   ├── Schemes.js             (Government schemes list & details)
│   │   ├── MandiRates.js          (Market rates display)
│   │   ├── CropGuide.js           (Crop cycle timeline with guide)
│   │   └── NearMe.js              (Nearby services & soil testing)
│   ├── data/
│   │   └── mockData.js            (All text content & mock data)
│   ├── App.js                     (Main app with routing)
│   ├── index.js                   (React entry point)
│   └── index.css                  (Global styles & Tailwind)
├── public/
│   └── index.html                 (HTML template)
├── package.json                   (Dependencies & scripts)
├── tailwind.config.js             (Tailwind configuration)
└── README.md                      (This file)
```

---

## 🎨 Color Theme

The application uses an earthy, agricultural-inspired color palette:

- **Primary Green:** `#16a34a` (Main green for CTAs, headers)
- **Secondary Green:** `#15803d` (Hover states, accents)
- **Orange Accent:** `#f97316` (Highlights, secondary CTAs)
- **White:** `#ffffff` (Clean backgrounds)
- **Gray:** `#1f2937 to #9ca3af` (Text and borders)

### Custom Tailwind Colors (tailwind.config.js)
```
kisan-green-600, kisan-green-700
kisan-orange-400, kisan-orange-500, kisan-orange-600
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js 14+ and npm installed
- Basic knowledge of React and Tailwind CSS

### Step 1: Install Dependencies
```bash
cd kisan-update
npm install
```

### Step 2: Install Required Packages (if not included)
```bash
npm install react react-dom react-router-dom lucide-react tailwindcss
npm install -D tailwindcss postcss autoprefixer
```

### Step 3: Run Development Server
```bash
npm start
```
The app will open at `http://localhost:3000`

### Step 4: Build for Production
```bash
npm run build
```

---

## 📝 Demo Credentials

**Login to test the application:**
- **Email:** `farmer@kisan`
- **Password:** `Kisan@123`

These credentials are hardcoded in `Login.js` for demo purposes.

---

## 🔄 Page Flow

### 1. **Login Page** (`/login`)
- Two modes: Login and Sign Up
- Demo credentials validation
- Redirects to Home on success
- Form validation with error messages

### 2. **Home Page** (`/`)
- Hero section with "Namaste Kisan Update" greeting
- Weather card with location and forecast
- Feature highlights (4 main sections)
- Preview of government schemes
- Call-to-action for signup

### 3. **Government Schemes** (`/schemes`)
- List of 5+ government schemes
- Search and filter functionality
- Detailed view for each scheme:
  - Deep explanation
  - Eligibility criteria
  - Step-by-step application process
  - Benefit amount
- FAQ section in sidebar

### 4. **Mandi Rates** (`/mandi-rates`)
- Real-time crop prices
- Filter by quality (Good, Premium, Standard)
- Price trend indicators (↑/↓)
- Market location and last updated time
- Modal with detailed price analysis
- Tips for selling at best prices

### 5. **Fasal Seva (Crop Guide)** (`/crop-guide`)
- Interactive timeline of 5 crop stages:
  1. Sowing (बुवाई)
  2. Germination & Growth (अंकुरण)
  3. Irrigation & Development (सिंचाई)
  4. Flowering & Fertilizing (खाद डालना)
  5. Harvesting (कटाई)
- For each stage:
  - Key tips
  - Recommended fertilizers with doses
  - Pest management and medicines
  - Duration and description

### 6. **Services Near Me** (`/services`)
- Three tabs:
  - **Stores:** Fertilizer and medicine shops with products, hours, location
  - **Soil Testing Labs:** Government and private labs with costs and services
  - **Self Testing Guide:** Step-by-step soil testing instructions at home
- Distance-based sorting
- Contact buttons for each service

---

## 💬 AI Kisaan Bot (AISidebar)

### Features
- **24/7 Availability:** Floating chat widget
- **Sample Queries:** Pre-built suggestions for common farming questions
- **Response Database:** Answers to queries like:
  - "Soil testing kaise karein?" (Hindi)
  - "Best fertilizer for Wheat?"
  - "Irrigation frequency for Rice?"
  - "Pest management without chemicals?"
  - And more...

### UI/UX
- Floating chat button (bottom-right)
- Expandable chat window
- Message history display
- Suggested query buttons
- Responsive design for mobile

---

## 📊 Mock Data Structure (mockData.js)

All editable content is stored in `src/data/mockData.js`:

```javascript
// Government Schemes
export const schemes = [
  {
    id, name, image, explanation, eligibility, howToApply, amount
  }
];

// Market Rates
export const mandiRates = [
  {
    id, crop, unit, currentPrice, previousPrice, trend, mandi, lastUpdated, quality
  }
];

// Crop Cycle Stages
export const cropCycleStages = [
  {
    id, stageName, duration, description, tips[], fertilizers[], medicines[]
  }
];

// Nearby Services
export const nearbyServices = {
  stores: [],
  soilTestingCenters: []
};

// AI Bot Responses
export const botResponses = {
  "Question": "Answer..."
};
```

**To customize content, simply edit the arrays in this file.**

---

## 🎯 Component Usage

### SchemeCard Component
```jsx
import SchemeCard from './components/SchemeCard';
import { schemes } from './data/mockData';

<SchemeCard 
  scheme={schemes[0]} 
  onClick={() => setSelectedScheme(schemes[0])}
/>
```

### WeatherCard Component
```jsx
import WeatherCard from './components/WeatherCard';

<WeatherCard />
```

### Navbar Component
```jsx
import Navbar from './components/Navbar';

<Navbar 
  isLoggedIn={isLoggedIn} 
  setIsLoggedIn={setIsLoggedIn} 
/>
```

---

## 🔐 Authentication Flow

1. User accesses `/login`
2. Enters credentials
3. Validated against `demoCredentials` in mockData.js
4. On success:
   - `isLoggedIn` state set to true
   - Saved to localStorage
   - Navbar, Footer, and AI Bot become visible
   - Redirected to home (`/`)
5. On logout:
   - State reset to false
   - Redirected to login
   - Navbar/Footer hidden

---

## 📱 Responsive Design

- **Mobile:** Hamburger menu, single column layouts
- **Tablet:** 2-column grids
- **Desktop:** 3-4 column grids, expanded sidebars
- All components tested for mobile-first design

### Breakpoints (Tailwind)
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

---

## 🎨 Styling Approach

### Tailwind CSS Classes Used
- **Color utilities:** `bg-kisan-green-600`, `text-white`, `border-kisan-orange-500`
- **Spacing:** `px-4`, `py-6`, `mb-8`, `space-y-4`
- **Layout:** `flex`, `grid`, `grid-cols-3`, `gap-6`
- **Typography:** `text-lg`, `font-bold`, `leading-relaxed`
- **Effects:** `shadow-lg`, `hover:shadow-xl`, `transition`, `rounded-lg`

### Custom CSS Classes
- `.text-shadow` - Text shadow effect
- `.gradient-text` - Green to orange gradient text
- `.glass-effect` - Frosted glass effect
- `.kisan-card` - Reusable card styling
- `.kisan-button` - Green button style
- `.kisan-button-orange` - Orange button style
- `.animate-fadeIn` - Fade animation
- `.toast-success/error/warning/info` - Alert styles

---

## 🌐 Routing Map

| Route | Component | Status | Protected |
|-------|-----------|--------|-----------|
| `/login` | Login | Public | No |
| `/` | Home | Public | No |
| `/schemes` | Schemes | Public | No |
| `/mandi-rates` | MandiRates | Public | No |
| `/crop-guide` | CropGuide | Public | No |
| `/services` | NearMe | Public | No |

**Note:** All pages are currently public. To make them protected, add route guards checking `isLoggedIn`.

---

## ✏️ How to Customize

### 1. Add New Government Scheme
```javascript
// In mockData.js
export const schemes = [
  // ... existing schemes
  {
    id: 6,
    name: "New Scheme Name",
    shortDesc: "Short description",
    image: "🌾",
    explanation: "Detailed explanation...",
    eligibility: ["Criteria 1", "Criteria 2"],
    howToApply: ["Step 1", "Step 2"],
    amount: "₹50,000"
  }
];
```

### 2. Add New Crop to Mandi Rates
```javascript
// In mockData.js
export const mandiRates = [
  // ... existing rates
  {
    id: 7,
    crop: "Sugarcane",
    unit: "Quintal",
    currentPrice: "₹350",
    previousPrice: "₹340",
    trend: "↑",
    mandi: "Balrampur Mandi, UP",
    lastUpdated: "Today at 9:00 AM",
    quality: "Standard"
  }
];
```

### 3. Add New Crop Cycle Stage
```javascript
// In mockData.js
export const cropCycleStages = [
  // ... existing stages
  {
    id: 6,
    stageName: "Post-Harvesting (कटाई के बाद)",
    duration: "1-2 weeks",
    description: "Storage and crop processing",
    tips: ["Store in dry place", "Monitor moisture"],
    fertilizers: [],
    medicines: []
  }
];
```

### 4. Change Color Theme
```javascript
// In tailwind.config.js
colors: {
  'kisan-green': {
    600: '#YOUR_COLOR_HEX'
  }
}
```

### 5. Add AI Bot Response
```javascript
// In mockData.js
export const botResponses = {
  "Your question here": "Detailed answer in English or Hindi...",
  // ... more responses
};
```

---

## 🐛 Known Limitations

- **No Backend:** All data is mock data in frontend
- **No Real APIs:** Weather, Mandi rates, and geolocation are hardcoded
- **No User Persistence:** User data not saved to database
- **No Notifications:** SMS/Email alerts not implemented
- **No Maps:** Interactive map placeholder in NearMe page
- **No Payment Gateway:** Scheme application doesn't process payments

---

## 🔮 Future Enhancements

1. **Backend Integration:** Connect to real APIs for live data
2. **User Profiles:** Save farmer data, preferences, crops
3. **Real Weather API:** Integrate OpenWeather or similar
4. **Live Mandi Data:** Real-time market rate feeds
5. **Push Notifications:** Price alerts and scheme reminders
6. **Interactive Maps:** Google Maps integration for services
7. **Multilingual Support:** Full Hindi, Marathi, Tamil support
8. **Offline Mode:** PWA support for offline access
9. **Video Tutorials:** Embedded farming video guides
10. **Community Forum:** Farmer-to-farmer discussion board
11. **Payment Integration:** Scheme application with e-payments
12. **Advanced Analytics:** Dashboard with farming statistics

---

## 📞 Support & Contact

For issues, questions, or feature requests:
- **Email:** support@kisanupdate.in
- **Phone:** +91-XXXX-XXXXX (Mock contact)
- **Website:** www.kisanupdate.in (Coming soon)

---

## 📄 License

This project is open-source and available for educational and personal use.

---

## 🙏 Credits

Built with ❤️ for Indian Farmers

**Team:** Kisan Update Development Team
**Created:** December 2024
**Version:** 1.0.0

---

## 📚 Additional Resources

### Learning Resources
- [React.js Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Router Guide](https://reactrouter.com)
- [Lucide React Icons](https://lucide.dev)

### Agricultural Information
- [PM-KISAN Official Site](https://pmkisan.gov.in)
- [Fasal Bima Yojana](https://pmfby.gov.in)
- [AGRISNET Mandi Information](https://agrisnet.nic.in)

---

## 🎓 Hindi Text Used in Application

- **नमस्ते** - Namaste (Greeting)
- **किसान** - Kisan (Farmer)
- **अपडेट** - Update
- **यौजना** - Yojana (Scheme)
- **मंडी भाव** - Mandi Bhav (Market Rates)
- **फसल सेवा** - Fasal Seva (Crop Service)
- **किसान मित्र** - Kisaan Mitra (Farmer Friend)
- **Tech से तरक्की** - Tech se Tarakki (Progress through Technology)

---

**Happy Farming! 🌾🚜**

---

*Last Updated: December 2024*
*Kisan Update v1.0.0*
