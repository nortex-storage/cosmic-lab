import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDUmuquPRCweWy5lPaGN4dwa1mm0i6MdXM",
  authDomain: "nortex-5f40e.firebaseapp.com",
  projectId: "nortex-5f40e",
  storageBucket: "nortex-5f40e.firebasestorage.app",
  messagingSenderId: "780486584446",
  appId: "1:780486584446:web:e35814148ffc2ef8b9d02f",
  measurementId: "G-ZMFY54VJWG"
};

async function testFirebase() {
  console.log("Initializing Firebase...");
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);

  try {
    console.log("Attempting to write a test document to Firestore...");
    const docRef = await addDoc(collection(db, "nortex_test"), {
      message: "Hello from Nortex Backend Test!",
      timestamp: new Date()
    });
    console.log("✅ Successfully wrote document with ID: " + docRef.id);

    console.log("Attempting to read from Firestore...");
    const querySnapshot = await getDocs(collection(db, "nortex_test"));
    let count = 0;
    querySnapshot.forEach((doc) => {
      count++;
    });
    console.log(`✅ Successfully read ${count} documents from 'nortex_test' collection.`);
    console.log("\\n🎉 Firebase configuration is VALID and WORKING!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Firebase Test Failed!");
    console.error(error.message);
    process.exit(1);
  }
}

testFirebase();
