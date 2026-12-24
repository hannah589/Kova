const { initializeApp, cert, getApps } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

const serviceAccountKey = JSON.parse(
  process.env.FIREBASE_SERVICE_ACCOUNT
);

// Prevent duplicate initialisation
const app = getApps().length
  ? getApps()[0]
  : initializeApp({
      credential: cert(serviceAccountKey),
    });

const db = getFirestore(app);

module.exports = { db };