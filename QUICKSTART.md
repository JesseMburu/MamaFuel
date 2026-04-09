📱 MAMAFUEL - Phase 2 Quick Start Guide
========================================

🏠 HOMEPAGE (index.html)
├─ New: 🔔 Notification banner at top
├─ Hero section with search
├─ Browse by location buttons
├─ Top meals with ⭐ ratings
└─ CTA for home cooks

🍽️ LISTINGS/BROWSE (listings.html)
├─ Pre-populated meals + user submissions
├─ Each meal card shows:
│  ├─ 🟢 Availability badge
│  ├─ 🧡 Favorite button (add to favorites)
│  ├─ ⭐ Star ratings
│  ├─ 📱 WhatsApp order button
│  └─ 👀 View Vendor Profile link
├─ Add new listing form with:
│  ├─ Dish name, price, location, phone
│  ├─ Vendor name
│  ├─ Availability toggle (default ON)
│  └─ Optional notes
├─ Reviews & ratings section
├─ Delivery options (3 tiers)
└─ Payment methods (M-Pesa, Cash, Call)

👤 ACCOUNT (account.html) ← NEW
├─ Login section
│  ├─ Email/Phone + Password
│  └─ Login button
├─ Sign Up section
│  ├─ Name, email, phone, password
│  ├─ "I'm a home cook" checkbox
│  └─ Create account button
└─ User Dashboard (after login)
   ├─ Welcome message with name
   ├─ ❤️ Your Favorite Meals
   │  └─ All favorited meals with WhatsApp links
   ├─ 📋 My Orders (coming soon)
   └─ 🎖️ My Listings (for vendors only)
      └─ Toggle availability on each meal

👨‍🍳 VENDOR PROFILE (vendor-profile.html) ← NEW
├─ Vendor header with name & location
├─ Stats display:
│  ├─ ⭐ Average rating
│  ├─ 🍽️ Total meals
│  ├─ 💬 Customer reviews
│  └─ 📅 Experience (years)
├─ 🍽️ Menu section
│  └─ All vendor's meals with cards
├─ 📞 Get in Touch
│  ├─ Phone link
│  └─ WhatsApp chat link
└─ ⭐ Customer Reviews section

📍 MAP VIEW (map.html) ← NEW
├─ Interactive map showing all vendors
├─ Location filter buttons:
│  ├─ All Vendors
│  ├─ Westlands
│  ├─ Kilimani
│  ├─ Embakasi
│  ├─ Kasarani
│  └─ Rongai
├─ Clickable vendor markers with:
│  ├─ Vendor name
│  ├─ Available meals count
│  ├─ Phone contact
│  ├─ 📱 WhatsApp button
│  └─ 👀 View Menu link
└─ 📋 Nearby Vendors list below

📞 CONTACT (contact.html)
└─ Contact form + info (unchanged)

🎨 STYLING FEATURES
├─ 🟢 Green availability badge
├─ 🔴 Red sold out badge
├─ 🧡 Heart emoji favorite button
├─ 💚 WhatsApp green buttons
├─ 🟠 Orange vendor profile links
├─ Smooth animations & hover effects
└─ Fully responsive (mobile, tablet, desktop)

💾 DATA STORAGE (localStorage)
├─ mamafuelUsers: All registered users
├─ mamafuelCurrentUser: Logged in user
├─ mamafuelListings: All meal listings
└─ mamafuelFavorites: User's favorite IDs

🔄 USER WORKFLOWS

📌 Scenario 1: Browse & Order
1. Go to Home page
2. Search or browse meals
3. Click "Order via WhatsApp" 💚
4. WhatsApp opens with pre-filled message
5. Chat with vendor to confirm

📌 Scenario 2: Save Favorites
1. Click 🧡 heart button on meal
2. Heart turns ❤️ red (favorited)
3. Go to Account page
4. View all ❤️ favorites in dashboard
5. Order via WhatsApp from favorites

📌 Scenario 3: Find Nearby Vendors
1. Click "Map" in navigation
2. See all vendors on map with pins
3. Click filter button for location
4. Click "View Menu" on vendor card
5. See complete vendor profile & reviews
6. Order via WhatsApp from menu

📌 Scenario 4: Become a Home Cook
1. Click Account → Sign Up
2. Check "I'm a home cook" ✓
3. Create account
4. Go to Listings page
5. Fill "Add Listing" form
6. Submit meal
7. View your meal in dashboard
8. Toggle availability anytime

⚙️ IMPORTANT NOTES

✅ All data persists in browser (localStorage)
✅ No account needed to browse (guest mode works)
✅ Create account to save favorites & add listings
✅ WhatsApp links use actual vendor phone numbers
✅ Map requires internet for tile layer
✅ All 5 Nairobi locations have coordinates entered
✅ Responsive design works on all devices
✅ No backend needed (fully client-side)

🔐 TEST CREDENTIALS

Try these for testing:
- Email: demo@mamafuel.com
- Password: demo123
(Create new account to register)

🚀 TESTING CHECKLIST

□ Add a meal from Listings page
□ Toggle availability twice
□ Click favorite heart button
□ Go to Account and check favorites
□ Create new account with "I'm a home cook"
□ Login and verify dashboard
□ Click WhatsApp button (opens WhatsApp Web)
□ Visit vendor profile from meal card
□ View map and filter by location
□ Click map markers to see vendor details
□ Test mobile view (responsive design)

❓ TROUBLESHOOTING

Q: Data disappeared after refresh?
A: Make sure browser localStorage isn't disabled

Q: WhatsApp links not working?
A: Need WhatsApp installed or web.whatsapp.com

Q: Map not showing?
A: Requires internet connection for map tiles

Q: Can't login?
A: Must have created account first via Sign Up

Q: Availability toggle not working?
A: Only available in Account dashboard for your meals

📞 Feature Summary
✅ Availability Indicators (🟢 Available / 🔴 Sold Out)
✅ User Accounts (Login/Signup with localStorage)
✅ Vendor Profiles (Complete menu + reviews + stats)
✅ WhatsApp Integration (One-click ordering)
✅ Interactive Map (View vendors by location)
✅ Favorites System (Save meals to account)
✅ Fully Responsive (Mobile + Tablet + Desktop)
✅ No Backend Required (Pure frontend/localStorage)

🎉 More features can be added later!
