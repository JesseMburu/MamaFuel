// Firebase services for MamaFuel - CDN Version
// This version works with Firebase loaded via CDN instead of ES modules

// Wait for Firebase to be available
function waitForFirebase() {
  return new Promise((resolve) => {
    if (typeof firebase !== 'undefined') {
      resolve();
    } else {
      const checkFirebase = setInterval(() => {
        if (typeof firebase !== 'undefined') {
          clearInterval(checkFirebase);
          resolve();
        }
      }, 100);
    }
  });
}

// Authentication functions
const authService = {
  async signUp(email, password, name) {
    await waitForFirebase();
    try {
      const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
      await userCredential.user.updateProfile({ displayName: name });
      return { success: true, user: userCredential.user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  async signIn(email, password) {
    await waitForFirebase();
    try {
      const userCredential = await firebase.auth().signInWithEmailAndPassword(email, password);
      return { success: true, user: userCredential.user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  async signOut() {
    await waitForFirebase();
    try {
      await firebase.auth().signOut();
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  onAuthStateChange(callback) {
    waitForFirebase().then(() => {
      firebase.auth().onAuthStateChanged(callback);
    });
  },

  getCurrentUser() {
    return firebase.auth().currentUser;
  }
};

// Listings functions
const listingsService = {
  async addListing(listingData) {
    await waitForFirebase();
    try {
      const docRef = await firebase.firestore().collection('listings').add({
        ...listingData,
        createdAt: firebase.firestore.Timestamp.now(),
        updatedAt: firebase.firestore.Timestamp.now()
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  async getListings(filters = {}) {
    await waitForFirebase();
    try {
      let query = firebase.firestore().collection('listings');

      if (filters.location) {
        query = query.where('location', '==', filters.location);
      }
      if (filters.available !== undefined) {
        query = query.where('available', '==', filters.available);
      }
      if (filters.vendorName) {
        query = query.where('vendorName', '==', filters.vendorName);
      }

      query = query.orderBy('createdAt', 'desc');

      const querySnapshot = await query.get();
      const listings = [];
      querySnapshot.forEach((doc) => {
        listings.push({ id: doc.id, ...doc.data() });
      });
      return { success: true, listings };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  async updateListing(listingId, updates) {
    await waitForFirebase();
    try {
      const docRef = firebase.firestore().collection('listings').doc(listingId);
      await docRef.update({
        ...updates,
        updatedAt: firebase.firestore.Timestamp.now()
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  async deleteListing(listingId) {
    await waitForFirebase();
    try {
      await firebase.firestore().collection('listings').doc(listingId).delete();
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  onListingsChange(callback, filters = {}) {
    waitForFirebase().then(() => {
      let query = firebase.firestore().collection('listings');

      if (filters.location) {
        query = query.where('location', '==', filters.location);
      }
      if (filters.available !== undefined) {
        query = query.where('available', '==', filters.available);
      }

      query = query.orderBy('createdAt', 'desc');

      return query.onSnapshot((querySnapshot) => {
        const listings = [];
        querySnapshot.forEach((doc) => {
          listings.push({ id: doc.id, ...doc.data() });
        });
        callback(listings);
      });
    });
  }
};

// Favorites functions
const favoritesService = {
  async addFavorite(userId, listingId) {
    await waitForFirebase();
    try {
      await firebase.firestore().collection('favorites').add({
        userId,
        listingId,
        createdAt: firebase.firestore.Timestamp.now()
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  async removeFavorite(userId, listingId) {
    await waitForFirebase();
    try {
      const querySnapshot = await firebase.firestore()
        .collection('favorites')
        .where('userId', '==', userId)
        .where('listingId', '==', listingId)
        .get();

      querySnapshot.forEach(async (doc) => {
        await doc.ref.delete();
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  async getUserFavorites(userId) {
    await waitForFirebase();
    try {
      const querySnapshot = await firebase.firestore()
        .collection('favorites')
        .where('userId', '==', userId)
        .get();

      const favorites = [];
      querySnapshot.forEach((doc) => {
        favorites.push({ id: doc.id, ...doc.data() });
      });
      return { success: true, favorites };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  async isFavorited(userId, listingId) {
    await waitForFirebase();
    try {
      const querySnapshot = await firebase.firestore()
        .collection('favorites')
        .where('userId', '==', userId)
        .where('listingId', '==', listingId)
        .get();

      return { success: true, isFavorited: !querySnapshot.empty };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// Reviews functions
const reviewsService = {
  async addReview(listingId, userId, userName, rating, text) {
    await waitForFirebase();
    try {
      await firebase.firestore().collection('reviews').add({
        listingId,
        userId,
        userName,
        rating: parseInt(rating),
        text,
        createdAt: firebase.firestore.Timestamp.now()
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  async getListingReviews(listingId) {
    await waitForFirebase();
    try {
      const querySnapshot = await firebase.firestore()
        .collection('reviews')
        .where('listingId', '==', listingId)
        .orderBy('createdAt', 'desc')
        .get();

      const reviews = [];
      querySnapshot.forEach((doc) => {
        reviews.push({ id: doc.id, ...doc.data() });
      });
      return { success: true, reviews };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// Migration helper - convert localStorage to Firebase
const migrationService = {
  async migrateLocalStorageToFirebase() {
    await waitForFirebase();
    try {
      // Migrate listings
      const localListings = JSON.parse(localStorage.getItem('mamafuelListings') || '[]');
      for (const listing of localListings) {
        await listingsService.addListing(listing);
      }

      console.log('Migration completed successfully');
      return { success: true };
    } catch (error) {
      console.error('Migration failed:', error);
      return { success: false, error: error.message };
    }
  }
};

// Make services available globally
window.FirebaseServices = {
  authService,
  listingsService,
  favoritesService,
  reviewsService,
  migrationService
};