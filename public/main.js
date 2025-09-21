import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCnk_YaS1Qd1RUVleUiUISWV-CddVqGGx4",
  authDomain: "tokomekar6191.firebaseapp.com",
  projectId: "tokomekar6191",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function loadItems() {
  console.log("loadinggggg");
  const ul = document.getElementById("itemList");
  const snapshot = await getDocs(collection(db, "items"));
  snapshot.forEach(doc => {
    const data = doc.data();
    const li = document.createElement("li");
    li.textContent = `${data.itemName} – Rp${data.itemPrice}`;
    ul.appendChild(li);
  });
}

loadItems();
