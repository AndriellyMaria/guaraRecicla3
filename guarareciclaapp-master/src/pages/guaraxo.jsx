import React from "react";
import { useNavigate } from "react-router-dom";
import '../assets/css/pages/guaraxo.css';

export default function TelaTutoriais() {
  const navigate = useNavigate();

  return (
    <div className="tutoriais-container">
      <button className="btn-voltar" onClick={() => navigate('/home')}>&lt;</button>

      <h1 className="titulo-guaraxo">Guaraxo</h1>

      <main>
        <h2>Tutoriais de Reciclagem</h2>

        <section className="tutorials-list">
          <div className="tutorial">
            <img
              src="https://www.larplasticos.com.br/wp-content/uploads/2020/02/11-scaled.jpg"
              alt="Imagem Tutorial 1"
              className="tutorial-img"
            />
            <p>Dicas práticas para separar o lixo corretamente.</p>
            <button>Tutorial 1</button>
          </div>

          <div className="tutorial">
            <img
              src="https://www.printodecor.com/wp-content/uploads/2023/02/macetas-recicladas.jpg"
              alt="Imagem Tutorial 2"
              className="tutorial-img"
            />
            <p>Como reutilizar materiais e reduzir o desperdício.</p>
            <button>Tutorial 2</button>
          </div>

          <div className="tutorial">
            <img
              src="https://i.ytimg.com/vi/a8_FHbpOQsQ/maxresdefault.jpg"
              alt="Imagem Tutorial 3"
              className="tutorial-img"
            />
            <p>O que pode e o que não pode ser reciclado?</p>
            <button>Tutorial 3</button>
          </div>
        </section>

        <section>
          <h3>Conheça o Guaraxo</h3>

          <div className="guaraxo-imagem">
          <img
        src="/imagens/guaraxo.png"
        alt="Guaraxo Mascote"
        className="img-coleta"
          />
          </div>

          <p className="guaraxo-desc">
            Guaraxo é o mascote da reciclagem! Ele nos guia em uma jornada divertida
            para aprender a cuidar do planeta com atitudes sustentáveis.
          </p>

          <a
            href="https://www.youtube.com/watch?v=SEU_LINK"
            target="_blank"
            rel="noopener noreferrer"
          >
            Assista ao vídeo do Guaraxo
          </a>
        </section>
      </main>
    </div>
  );
}
