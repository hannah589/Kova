// Import the firebase admin sdk to communicate with firebase
const { initializeApp, cert } = require("firebase-admin");
const { getFirestore } = require("firebase-admin/firestore");
const config = require("./config");

// Load service account credentials from config
const serviceAccountKey = require(config.firebase.serviceAccountKey)

// Initialize Firebase Admin (load settings, before use)
initializeApp({
  credential: cert(serviceAccountKey)
});

// Get Firestore database reference
const db = getFirestore();

module.exports = { db }
