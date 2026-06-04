import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCIsUgF1So-A_96i75_r-ucZolbOSqirkg",
  authDomain: "remindernotificationapp-fc8dd.firebaseapp.com",
  projectId: "remindernotificationapp-fc8dd",
  storageBucket: "remindernotificationapp-fc8dd.firebasestorage.app",
  messagingSenderId: "222322804720",
  appId: "1:222322804720:web:3a0156602bb7ab590dff35",
  measurementId: "G-64XPZ7WZKE"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;