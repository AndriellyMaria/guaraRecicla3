import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/css/pages/home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="background-green"></div>
      <h1 className="titulo-home">GuaraRecicla</h1>

      <button
        onClick={() => navigate('/calendario')}
        className="home-button full-width"
      >
        Calendário
      </button>

      <div className="row">
        <button
          onClick={() => navigate('/mapa')}
          className="home-button half"
        >
          Mapa
        </button>

        <button
          onClick={() => navigate('/social')}
          className="home-button half"
        >
          Social
        </button>
      </div>

      <button
        onClick={() => navigate('/guaraxo')}
        className="home-button full-width"
      >
        Guaraxo
      </button>
    </div>
  );
}

export default Home;
