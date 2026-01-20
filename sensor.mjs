import { initializeApp } from "firebase/app";
import { getDatabase, ref, set } from "firebase/database";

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
const db = getDatabase(app);

console.log("--- INICIANDO SENSOR VIRTUAL ---");
console.log("Presiona Ctrl + C para detener.");

setInterval(() => {
  // Generar temperatura aleatoria entre 20 y 90 grados
  const temp = Math.floor(Math.random() * (90 - 20 + 1) + 20);
  
  console.log(`📡 Enviando dato: ${temp}°C ...`);
  
  set(ref(db, 'sensores/temperatura'), temp)
    .catch((error) => console.error("Error al enviar:", error));

}, 3000); // Enviar cada 3 segundos