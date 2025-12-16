// Importación de la página Servicios
import Servicios from "./pages/Servicios";

// Componente principal de la aplicación PinturaPro
function App() {
  return (
    <div>
      <h1>PinturaPro</h1>
      <p>Sistema de gestión de servicios de pintura</p>

      {/* Módulo de servicios */}
      <Servicios />
    </div>
  );
}

export default App;
