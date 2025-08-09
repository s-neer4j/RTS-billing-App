// =====================
// Firebase Configuration
// =====================
const firebaseConfig = {
  apiKey: "AIzaSyAR_d8Frhvem5z-PKrvMfDU__T4S7mxNJQ",
  authDomain: "rts-billing-software.firebaseapp.com",
  projectId: "rts-billing-software",
  storageBucket: "rts-billing-software.firebasestorage.app",
  messagingSenderId: "232534152639",
  appId: "1:232534152639:web:3882d75486a015e815bd0a",
  measurementId: "G-99YR0V9FXE"
};

// Initialize Firebase (v8 style)
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// =====================
// LOGIN
// =====================
window.login = async function () {
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("password").value.trim();

  if (!email || !pass) {
    return alert("Please enter email and password.");
  }

  try {
    await auth.signInWithEmailAndPassword(email, pass);
    alert("Login successful!");
    document.getElementById("login-section").style.display = "none";
    document.getElementById("app-section").style.display = "block";
  } catch (err) {
    alert("Login failed: " + err.message);
  }
};

// =====================
// LOGOUT
// =====================
window.logout = function () {
  auth.signOut().then(() => {
    document.getElementById("app-section").style.display = "none";
    document.getElementById("login-section").style.display = "block";
  });
};

// =====================
// AUTH STATE CHANGE
// =====================
auth.onAuthStateChanged(user => {
  if (user) {
    document.getElementById("login-section").style.display = "none";
    document.getElementById("app-section").style.display = "block";
  } else {
    document.getElementById("login-section").style.display = "block";
    document.getElementById("app-section").style.display = "none";
  }
});

// =====================
// SECTION SWITCH
// =====================
window.showSection = function (section) {
  document.getElementById("billing").style.display = "none";
  document.getElementById("inventory").style.display = "none";
  document.getElementById(section).style.display = "block";
};

// =====================
// GENERATE INVOICE
// =====================
window.generateInvoice = async function () {
  const customer = prompt("Customer Name:");
  if (!customer) return alert("Customer name required!");

  const invoice = {
  customer,
  items: [
    { name: "Wall Tile", qty: 5, price: 150 }
  ],
  date: firebase.firestore.Timestamp.now(),
  formattedDate: new Date().toLocaleString(),
  paid: false
};


  try {
    await db.collection("invoices").add(invoice);
    alert("Invoice created!");
  } catch (err) {
    alert("Error creating invoice: " + err.message);
  }
};

// =====================
// ADD INVENTORY ITEM
// =====================
window.addInventoryItem = async function () {
  const name = prompt("Item name?");
  const price = parseFloat(prompt("Selling Price?"));
  const qty = parseInt(prompt("Quantity?"));

  if (!name || isNaN(price) || isNaN(qty)) return alert("Invalid input.");

  const item = {
  name,
  price,
  qty,
  createdAt: firebase.firestore.Timestamp.now(),
  formattedDate: new Date().toLocaleString()
};


  try {
    await db.collection("inventory").add(item);
    alert("Item added to inventory!");
  } catch (err) {
    alert("Error saving item: " + err.message);
  }
};
