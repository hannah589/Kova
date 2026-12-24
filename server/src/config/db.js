// Import Firebase Admin SDK to connect to Firebase
const { initializeApp, cert, getApps } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

// Import config to access the service account credentials path
const config = require("./config");

// Load service account credentials
// supports both vercel and localhost
const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT) 
  : require(config.firebase.serviceAccountKey)

// Initialize Firebase Admin with service account credentials (Load settings, before starting the server)
// avoid duplicate initialization with vercel
const app = getApps().length
    ? getApps()[0]
    : initializeApp({
        credential: cert(serviceAccountKey)
    });

// Get Firestore database instance
const db = getFirestore();

module.exports = { db };