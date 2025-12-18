# Kisan Update - Quick Start Guide

## 🚀 Getting Started (5 minutes)

### Step 1: Navigate to Project Folder
```bash
cd kisan-update
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm start
```

The application will automatically open at `http://localhost:3000`

---

## 🔐 Login to Application

### Demo Credentials:
- **Email/Username:** `farmer@kisan`
- **Password:** `Kisan@123`

Or create a new account using the Sign Up option.

---

## 📂 Project Structure Quick Reference

```
src/
├── components/          ← Reusable UI components
│   ├── Navbar.js       ← Top navigation
│   ├── Footer.js       ← Bottom footer
│   ├── WeatherCard.js  ← Weather display
│   ├── SchemeCard.js   ← Scheme card
│   └── AISidebar.js    ← AI chatbot
│
├── pages/              ← Page-level components
│   ├── Login.js        ← Authentication
│   ├── Home.js         ← Dashboard
│   ├── Schemes.js      ← Government schemes
│   ├── MandiRates.js   ← Market prices
│   ├── CropGuide.js    ← Farming guide
│   └── NearMe.js       ← Nearby services
│
└── data/
    └── mockData.js     ← All editable content
```

---

## ✏️ Editing Content

### To Change Text Content:
1. Open `src/data/mockData.js`
2. Edit arrays like `schemes`, `mandiRates`, `botResponses`, etc.
3. Changes will auto-reload in browser

### To Change Colors:
1. Open `tailwind.config.js`
2. Modify `colors.kisan-green` and `colors.kisan-orange`
3. Restart dev server

### To Change Styling:
1. Open individual component files in `src/components/` or `src/pages/`
2. Modify Tailwind classes in className attributes
3. Changes reflect immediately

---

## 🎨 Key Features Location

| Feature | Location |
|---------|----------|
| Login Page | `/login` → `src/pages/Login.js` |
| Home Dashboard | `/` → `src/pages/Home.js` |
| Government Schemes | `/schemes` → `src/pages/Schemes.js` |
| Market Rates | `/mandi-rates` → `src/pages/MandiRates.js` |
| Crop Guide | `/crop-guide` → `src/pages/CropGuide.js` |
| Services Near Me | `/services` → `src/pages/NearMe.js` |
| AI Chatbot | Floating button → `src/components/AISidebar.js` |
| Navigation Bar | Top of page → `src/components/Navbar.js` |
| Footer | Bottom of page → `src/components/Footer.js` |

---

## 🔧 Common Tasks

### Add a New Scheme
1. Open `src/data/mockData.js`
2. Add object to `schemes` array with fields: id, name, image, explanation, eligibility, howToApply, amount
3. Save file - it will appear in `/schemes` page

### Add AI Bot Response
1. Open `src/data/mockData.js`
2. Add key-value to `botResponses` object
3. Example: `"Question in English": "Answer in English/Hindi"`

### Add New Crop Price
1. Open `src/data/mockData.js`
2. Add object to `mandiRates` array
3. Include: crop name, price, trend (↑/↓), mandi location, quality

### Change Language
1. Edit text directly in components
2. Bilingual (English + Hindi) is supported throughout

---

## 🏗️ Build & Deployment

### Development Mode
```bash
npm start
```
Runs on `http://localhost:3000` with hot reload

### Production Build
```bash
npm run build
```
Creates optimized build in `build/` folder

### Deploy to Server
1. Build the project: `npm run build`
2. Upload `build/` folder to your web server
3. Ensure index.html is served for all routes (for React Router)

---

## 🎯 Color Palette Quick Reference

| Element | Color | Tailwind Class |
|---------|-------|---|
| Primary Green | `#16a34a` | `bg-kisan-green-600` |
| Dark Green | `#15803d` | `bg-kisan-green-700` |
| Orange Accent | `#f97316` | `bg-kisan-orange-500` |
| Light Green | `#f0fdf4` | `bg-kisan-green-50` |
| Light Orange | `#fff7ed` | `bg-kisan-orange-50` |
| Text Gray | `#1f2937` | `text-gray-800` |

---

## 📱 Responsive Breakpoints

- **Mobile:** Up to 640px (single column)
- **Tablet:** 640px - 1024px (2 columns)
- **Desktop:** 1024px+ (3-4 columns)

All components are mobile-first responsive.

---

## 🔍 Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## ⚙️ Environment Setup

### Node.js Version
Required: 14.0.0 or higher
Recommended: 16+ or 18+

### Check Installation
```bash
node --version
npm --version
```

---

## 📦 Dependencies Installed

- `react@18.2.0` - UI library
- `react-dom@18.2.0` - DOM rendering
- `react-router-dom@6.8.0` - Routing
- `lucide-react@0.263.1` - Icons
- `tailwindcss@3.3.0` - Styling
- `react-scripts@5.0.1` - Build tooling

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Use different port
PORT=3001 npm start
```

### Tailwind Styles Not Showing
1. Restart dev server
2. Clear browser cache
3. Check `tailwind.config.js` has correct content paths

### Module Not Found Errors
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Fails
```bash
# Clear cache and rebuild
npm run build -- --reset-cache
```

---

## 📚 Useful Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests (if configured)
npm test

# Eject (advanced - not recommended)
npm run eject

# List installed packages
npm list

# Update packages
npm update
```

---

## 🔒 Security Notes

- Demo credentials are hardcoded (for testing only)
- Replace with real authentication before production
- Sensitive data should be in environment variables
- Use HTTPS in production
- Implement proper input validation
- Use secure storage for tokens/sessions

---

## 📞 Need Help?

### Common Issues & Solutions

**Q: Styles not applying?**
A: Clear browser cache, restart dev server

**Q: Content not updating?**
A: Verify changes in mockData.js, refresh page

**Q: Responsive design broken?**
A: Check device toolbar, clear cache

**Q: AI Bot not responding?**
A: Ensure query matches botResponses keys in mockData.js

---

## 🎓 Learning Path

1. **Understand Structure:** Review folder layout and file organization
2. **Explore Components:** Check `src/components/` for reusable UI
3. **Review Pages:** Look at `src/pages/` for different sections
4. **Edit Content:** Modify `src/data/mockData.js` safely
5. **Styling:** Customize Tailwind classes in components
6. **Routing:** Check `src/App.js` for route definitions
7. **State Management:** Study how `isLoggedIn` state flows through app

---

## 🚀 Next Steps

1. ✅ Start the dev server
2. ✅ Login with demo credentials
3. ✅ Explore all pages
4. ✅ Edit mockData.js with your own content
5. ✅ Customize colors and styling
6. ✅ Build for production when ready

---

**Happy Coding! 🌾💚**

Version: 1.0.0
Last Updated: December 2024
