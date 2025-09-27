import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import '../assets/css/pages/mapa.css';

const pontosColeta = [
  { nome: "Zandoná", coords: [-26.485, -49.065] },
  { nome: "Loteamento Bananal", coords: [-26.495, -49.070] },
  { nome: "Flor de Maracujá", coords: [-26.480, -49.060] },
  { nome: "Quati", coords: [-26.475, -49.055] },
  { nome: "Caixa D’água", coords: [-26.488, -49.072] },
  { nome: "Serenata", coords: [-26.490, -49.068] },
];

export default function Mapa() {
  const navigate = useNavigate();
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const marcadores = useRef({});

  useEffect(() => {
    if (!mapInstance.current && mapRef.current) {
      // Inicializa o mapa
      mapInstance.current = L.map(mapRef.current).setView([-26.4900, -49.0687], 13);

      // Camada do OpenStreetMap
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(mapInstance.current);

      // Adiciona marcadores
      pontosColeta.forEach((ponto) => {
        const marker = L.marker(ponto.coords).addTo(mapInstance.current).bindPopup(`<b>${ponto.nome}</b>`);
        marcadores.current[ponto.nome] = marker;
      });
    }

    return () => {
      // Cleanup do mapa ao desmontar componente
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
        marcadores.current = {};
      }
    };
  }, []);

  const focarNoPonto = (nome) => {
    if (!mapInstance.current) return;

    const marker = marcadores.current[nome];
    if (marker) {
      mapInstance.current.setView(marker.getLatLng(), 16, { animate: true });
      marker.openPopup();
    }
  };

  return (
    <div className="pagina-mapa">
      <button className="btn-voltar" onClick={() => navigate('/home')}>&lt;</button>
      <h1 className="titulo-principal">Mapa dos Pontos de Coleta - Guaramirim/SC</h1>

      <div ref={mapRef} className="map-container" />
      <div className="lista-pontos">
        <h3>Principais Pontos de Coleta</h3>
        <ul>
          {pontosColeta.map((ponto) => (
            <li
              key={ponto.nome}
              onClick={() => focarNoPonto(ponto.nome)}
              tabIndex={0}
              role="button"
              onKeyDown={e => e.key === 'Enter' && focarNoPonto(ponto.nome)}
              className="item-ponto"
              aria-label={`Focar no ponto ${ponto.nome}`}
            >
              {ponto.nome}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
