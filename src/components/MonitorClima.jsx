import { useState, useEffect } from 'react';
import { ref, onValue } from "firebase/database";
import { db } from '../firebase/client';

export default function MonitorClima() {
  const [temperatura, setTemperatura] = useState(0);
  const [conectado, setConectado] = useState(false);

  useEffect(() => {
    const sensorRef = ref(db, 'sensores/temperatura');
    
    // Escuchar cambios en tiempo real
    const unsubscribe = onValue(sensorRef, (snapshot) => {
      const data = snapshot.val();
      setTemperatura(data);
      setConectado(true);
    });

    return () => unsubscribe();
  }, []);

  // Lógica para cambiar colores según el calor
  const getColor = () => {
    if (temperatura < 30) return 'green'; // Normal
    if (temperatura < 70) return 'orange'; // Caliente
    return 'red'; // Peligro
  };

  return (
    <div style={{ 
      border: '2px solid #333', 
      borderRadius: '15px', 
      padding: '20px', 
      textAlign: 'center',
      maxWidth: '300px',
      margin: '20px auto',
      background: '#f4f4f4'
    }}>
      <h2 style={{ color: '#333' }}>📡 Sensor Remoto 01</h2>
      
      {!conectado ? (
        <p>Conectando a satélite...</p>
      ) : (
        <div>
          <h1 style={{ 
            fontSize: '4rem', 
            margin: '10px 0', 
            color: getColor() 
          }}>
            {temperatura}°C
          </h1>
          <p style={{ fontWeight: 'bold' }}>
            ESTADO: {temperatura > 70 ? '¡CRÍTICO!' : 'Estable'}
          </p>
        </div>
      )}
    </div>
  );
}