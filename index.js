const functions = require("firebase-functions");
const admin = require("firebase-admin");
const express = require("express");

admin.initializeApp();
const db = admin.firestore();
const app = express();
app.use(express.json());

const users = db.collection("users");
const items = db.collection("items");

app.post("/signup", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ error: "Missing fields" });

    const exists = await users.where("username", "==", username).get();
    if (!exists.empty) return res.status(400).json({ error: "Username taken" });

    await users.add({ username, password });
    res.json({ status: "ok" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.post("/items", async (req, res) => {
  try {
    const { itemId, itemName, itemPrice } = req.body;
    if (!itemId || !itemName || !itemPrice)
      return res.status(400).json({ error: "Missing fields" });

    const exists = await items.where("itemId", "==", itemId).get();
    if (!exists.empty) return res.status(400).json({ error: "Item ID exists" });

    await items.add({ itemId, itemName, itemPrice });
    res.json({ status: "ok" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

exports.api = functions.https.onRequest(app);
