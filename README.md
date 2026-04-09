# MamaFuel - Firebase Integration

MamaFuel is a food marketplace connecting Nairobi residents with affordable home-cooked meals. This version includes Firebase integration for authentication, database storage, and real-time updates.

## 🚀 Quick Start

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Set up Firebase:**
   - Follow the setup guide in `FIREBASE_SETUP.md`
   - Update `firebase.js` with your Firebase config

3. **Run the App:**
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
mamafuel/
├── firebase.js              # Firebase configuration
├── firebase-services.js     # Database operations & auth
├── package.json            # Dependencies & scripts
├── FIREBASE_SETUP.md       # Setup instructions
├── index.html              # Homepage
├── listings.html           # Food listings & add listing form
├── account.html            # User authentication & dashboard
├── map.html                # Interactive vendor map
├── vendor-profile.html     # Individual vendor pages
├── contact.html            # Contact form
└── styles.css              # Styling
```

## 🔧 Firebase Services

### Authentication (`authService`)
- User registration & login
- Password-based authentication
- Real-time auth state monitoring

### Listings (`listingsService`)
- Add, update, delete food listings
- Real-time listing updates
- Location-based filtering

### Favorites (`favoritesService`)
- Add/remove favorites
- User-specific favorite lists

### Reviews (`reviewsService`)
- Add reviews for listings
- Retrieve reviews by listing

## 🗄️ Database Structure

### Collections:
- `users` - User profiles
- `listings` - Food listings
- `favorites` - User favorites
- `reviews` - Listing reviews

### Security Rules:
- Listings: Readable by all, writable by authenticated users
- Users: Private, only accessible by owner
- Favorites: Private, only accessible by owner
- Reviews: Readable by all, writable by authenticated users

## 🔐 Authentication Flow

1. User registers/logs in via `account.html`
2. Firebase Auth handles authentication
3. Auth state is monitored across all pages
4. Navigation updates based on login status
5. Protected features require authentication

## 📱 Features

- ✅ User registration & authentication
- ✅ Add food listings (authenticated users only)
- ✅ Browse listings with search & filters
- ✅ Interactive map with vendor locations
- ✅ Favorites system
- ✅ Vendor profiles
- ✅ WhatsApp integration
- ✅ Real-time updates

## 🛠️ Development

### Local Development:
```bash
npm run dev  # Start development server
```

### Firebase Emulators (Optional):
For local testing without Firebase project:
```javascript
// In firebase.js, uncomment emulator code
connectAuthEmulator(auth, "http://localhost:9099");
connectFirestoreEmulator(db, 'localhost', 8080);
```

### Migrate Existing Data:
```bash
npm run migrate
```

## 🚀 Deployment

1. Build for production
2. Deploy to Firebase Hosting:
   ```bash
   firebase init hosting
   firebase deploy
   ```

## 📞 Support

- Check browser console for errors
- Verify Firebase configuration
- Review Firebase documentation
- Test with Firebase emulators locally

## 📋 TODO

- [ ] Image upload for listings
- [ ] Push notifications
- [ ] Advanced search filters
- [ ] Order tracking
- [ ] Payment integration
- [ ] Admin dashboard