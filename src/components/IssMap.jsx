import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Corrigindo o ícone padrão do Leaflet (porque não carrega certo com Vite)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function IssMap() {
  const [position, setPosition] = useState([0, 0]);

  useEffect(() => {
    async function fetchPosition() {
      try {
        // Usando proxy local para evitar CORS
        const res = await fetch("/iss-now.json");
        const data = await res.json();
        const { latitude, longitude } = data.iss_position;
        setPosition([parseFloat(latitude), parseFloat(longitude)]);
      } catch (error) {
        console.error("Erro ao buscar posição da ISS:", error);
      }
    }

    fetchPosition();

   const interval = setInterval(fetchPosition, 60000); // 1 minuto

    return () => clearInterval(interval);
  }, []);

  return (
    <MapContainer
      center={position}
      zoom={3}
      style={{ height: "80vh", width: "100%" }}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position}>
        <Popup>Estação Espacial Internacional está aqui!</Popup>
      </Marker>
    </MapContainer>
  );
}
