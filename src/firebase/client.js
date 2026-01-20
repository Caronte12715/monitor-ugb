import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyD7FzEwfWflpAwPH3PVPbFIPP18JK63KKk",
  authDomain: "monitor-ugb-guevara.firebaseapp.com",
  databaseURL: "https://monitor-ugb-guevara-default-rtdb.firebaseio.com",
  projectId: "monitor-ugb-guevara",
  storageBucket: "monitor-ugb-guevara.firebasestorage.app",
  messagingSenderId: "776020361573",
  appId: "1:776020361573:web:ad70add65a9377e021618c"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);