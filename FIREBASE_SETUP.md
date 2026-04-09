# MamaFuel Firebase Setup Guide

## 🚀 Firebase Integration for MamaFuel

This guide will help you set up Firebase as the database for MamaFuel, replacing localStorage with a robust cloud database.

## Prerequisites

- Node.js installed (for package management)
- A Google account
- Basic understanding of Firebase

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: `mamafuel-[your-name]`
4. Enable Google Analytics (optional but recommended)
5. Choose your Google Analytics account
6. Click "Create project"

## Step 2: Enable Firebase Services

### Authentication
1. In your Firebase project, go to "Authentication" in the left sidebar
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" sign-in method
5. (Optional) Enable other providers like Google, Phone, etc.

### Firestore Database
1. Go to "Firestore Database" in the left sidebar
2. Click "Create database"
3. Choose "Start in test mode" (you can change security rules later)
4. Select a location (choose one close to Nairobi, like `europe-west` or `asia-south1`)

## Step 3: Get Firebase Configuration

1. In your Firebase project, click the gear icon → "Project settings"
2. Scroll down to "Your apps" section
3. Click "Add app" → Web app (</>)
4. Enter app nickname: "MamaFuel Web App"
5. **Important:** Check "Also set up Firebase Hosting" (optional but recommended)
6. Click "Register app"
7. Copy the Firebase config object - you'll need this for the next step

## Step 4: Configure MamaFuel with Firebase

1. Open `firebase.js` in your project
2. Replace the `firebaseConfig` object with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-actual-sender-id",
  appId: "your-actual-app-id"
};
```

## Step 5: Install Dependencies

Run these commands in your project directory:

```bash
# Install Firebase SDK
npm install firebase

# Install development server (optional)
npm install --save-dev serve
```

## Step 6: Update HTML Files

The Firebase integration requires updating your HTML files to use ES6 modules. Update the `<script>` tags in your HTML files:

### For files that need Firebase:
- `index.html`
- `listings.html`
- `account.html`
- `map.html`
- `vendor-profile.html`
- `contact.html`

Change the script tag from:
```html
<script src="script.js"></script>
```

To:
```html
<script type="module" src="script.js"></script>
```

## Step 7: Migrate Existing Data (Optional)

If you have existing data in localStorage, you can migrate it to Firebase:

```bash
npm run migrate
```

## Step 8: Security Rules

Update your Firestore security rules in the Firebase Console:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Listings are readable by everyone, writable by authenticated users
    match /listings/{listing} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && request.auth.uid == resource.data.userId;
    }

    // Users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Favorites are personal
    match /favorites/{favorite} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }

    // Reviews are readable by everyone, writable by authenticated users
    match /reviews/{review} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

## Step 9: Test the Integration

1. Start your development server:
```bash
npm run dev
```

2. Open your browser and test:
   - User registration/login
   - Adding listings
   - Viewing listings on the map
   - Favorites functionality

## Troubleshooting

### Common Issues:

1. **"Firebase: No Firebase App '[DEFAULT]' has been created"**
   - Make sure `firebase.js` is imported before other Firebase services

2. **"CORS error" or "Mixed Content"**
   - Make sure you're serving over HTTPS in production
   - For development, use `http://localhost`

3. **Authentication not working**
   - Check that Authentication is enabled in Firebase Console
   - Verify your Firebase config is correct

4. **Data not saving**
   - Check Firestore security rules
   - Ensure user is authenticated for write operations

### Debug Mode:

Add this to your `firebase.js` to enable debug logging:

```javascript
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';

// For development only
if (process.env.NODE_ENV === 'development') {
  connectAuthEmulator(auth, "http://localhost:9099");
  connectFirestoreEmulator(db, 'localhost', 8080);
}
```

## Production Deployment

1. Build your app for production
2. Update Firebase config with production values
3. Deploy to Firebase Hosting:
```bash
firebase init hosting
firebase deploy
```

## Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify your Firebase configuration
3. Review the Firebase documentation
4. Check that all dependencies are installed

## Next Steps

- Implement user profiles
- Add image upload for listings
- Set up push notifications
- Add analytics tracking
- Implement search and filtering with Firebase queries