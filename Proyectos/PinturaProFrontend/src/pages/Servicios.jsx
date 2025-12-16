import Servicio from "../components/Servicio";

// Página que muestra los servicios de pintura disponibles
function Servicios() {
  // Lista de servicios según el proyecto PinturaPro
  const listaServicios = [
    "Pintura Interior",
    "Pintura Exterior",
    "Pintura Decorativa",
    "Impermeabilización",
    "Reparación de Paredes",
  ];

  return (
    <div>
      <h2>Servicios de Pintura</h2>

      <ul>
        {listaServicios.map((servicio, index) => (
          <Servicio key={index} nombre={servicio} />
        ))}
      </ul>
    </div>
  );
}

export default Servicios;
