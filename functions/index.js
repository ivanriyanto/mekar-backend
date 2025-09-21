const functions = require("firebase-functions");
const admin = require("firebase-admin");
const express = require("express");

admin.initializeApp();
const db = admin.firestore();
const app = express();
app.use(express.json());

app.get("/items", async (_req, res) => {
  const snapshot = await db.collection("items").get();
  const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  res.json(data);
});

exports.api = functions
  .region('us-central1')
  .https.onRequest(app);

