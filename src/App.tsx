import Balatro from './components/Balatro/Balatro';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      
      {/* EL FONDO SHADER */}
      <Balatro
        isRotate={false}
        mouseInteraction={true}
        pixelFilter={700} // Valor más bajo = más pixel art, más alto = más HD
        color1="#DE443B" // Rojo (Cámbialos a los colores de Insight Vortex)
        color2="#006BB4" 
      />

      {/* TU CONTENIDO ENCIMA */}
      <div style={{ position: 'relative', zIndex: 1, color: 'white', padding: '50px' }}>
      </div>

    </div>
  );
}

export default App;