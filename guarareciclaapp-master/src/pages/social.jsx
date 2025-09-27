import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/css/pages/social.css';

const Social = () => {
  const navigate = useNavigate();
  const posts = [
    {
      id: 1,
      titulo: 'Coleta de Plásticos',
      descricao: 'Hoje recolhemos mais de 100kg de plástico na região central!',
      foto: 'https://img.freepik.com/fotos-premium/maos-de-um-ativista-recolhendo-plasticos-e-lixo-que-poluem-o-mar_1257223-110095.jpg', // imagem 1
    },
    {
      id: 2,
      titulo: 'Mutirão de Reciclagem',
      descricao: 'Voluntários se reuniram para separar recicláveis no bairro Avaí.',
      foto: 'https://segredosdomundo.r7.com/wp-content/uploads/2020/08/reciclagem-2-1536x1024.jpg', // imagem 2
    },
  ];
  

  return (
    <div className="pagina-social">
      {/* Botão de voltar */}
      <button className="btn-voltar" onClick={() => navigate('/home')}>&lt;</button>

      {/* Bolinha de perfil */}
      <div
        className="perfil-bolinha"
        onClick={() => alert('Meu perfil - funcionalidade a implementar')}
        title="Meu perfil"
        aria-label="Foto de perfil"
      />

      {/* Título centralizado */}
      <h1 className="titulo-social">Social</h1>

      {/* Lista de posts */}
      <div className="lista-posts">
        {posts.map((post) => (
          <div key={post.id} className="card-post">
            <img src={post.foto} alt={`Foto do ${post.titulo}`} className="post-img" />
            <div className="info">
              <h3>{post.titulo}</h3>
              <p>{post.descricao}</p>
            </div>
            <button
              className="btn-curtir"
              onClick={() => alert('Curtir - funcionalidade a implementar')}
              aria-label="Curtir"
            >
              ♥
            </button>
          </div>
        ))}
      </div>

      {/* Botão de adicionar post */}
      <button
        className="btn-adicionar"
        onClick={() => alert('Adicionar publicação - funcionalidade a implementar')}
        aria-label="Adicionar publicação"
      >
        +
      </button>
    </div>
  );
};

export default Social;
