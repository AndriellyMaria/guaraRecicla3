import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/css/pages/calendario.css';

const BAIRROS_GUARAMIRIM = [
  { id: 1, nome: 'AMIZADE', horarios: { Segunda: '07:00 - 09:00', Quinta: '07:00 - 09:00' }},
  { id: 2, nome: 'AVAÍ', horarios: { Terça: '08:00 - 10:00', Sexta: '08:00 - 10:00' }},
  { id: 3, nome: 'BANANAL DO SUL', horarios: { Quarta: '09:00 - 11:00', Sábado: '09:00 - 11:00' }},
  { id: 4, nome: 'BARRO BRANCO', horarios: { Segunda: '13:00 - 15:00', Quinta: '13:00 - 15:00' }},
  { id: 5, nome: 'BEIRA RIO', horarios: { Terça: '14:00 - 16:00', Sexta: '14:00 - 16:00' }},
  { id: 6, nome: 'BR 280 (Weg Química até Trevo Rodovia do Arroz)', horarios: { Quarta: '10:00 - 12:00', Sábado: '10:00 - 12:00' }},
  { id: 7, nome: 'BR-280 (Trevo Blumenau até Trevo Rodovia do Arroz)', horarios: { Segunda: '08:00 - 10:00', Quinta: '08:00 - 10:00' }},
  { id: 8, nome: 'BR-280 (Weg Química até Divisa Araquari)', horarios: { Terça: '09:00 - 11:00', Sexta: '09:00 - 11:00' }},
  { id: 9, nome: 'BRUDERTHAL (SC-108)', horarios: { Quarta: '07:00 - 09:00', Sábado: '07:00 - 09:00' }},
  { id: 10, nome: 'CAIXA D\'ÁGUA', horarios: { Segunda: '14:00 - 16:00', Quinta: '14:00 - 16:00' }},
  { id: 11, nome: 'CENTRO/ RICO DIANA', horarios: { Terça: '08:00 - 10:00', Sexta: '08:00 - 10:00' }},
  { id: 12, nome: 'CORTICEIRA', horarios: { Quarta: '13:00 - 15:00', Sábado: '13:00 - 15:00' }},
  { id: 13, nome: 'CORTICEIRINHA', horarios: { Segunda: '10:00 - 12:00', Quinta: '10:00 - 12:00' }},
  { id: 14, nome: 'ESCOLINHA', horarios: { Terça: '07:00 - 09:00', Sexta: '07:00 - 09:00' }},
  { id: 15, nome: 'FIGUEIRINHA', horarios: { Quarta: '14:00 - 16:00', Sábado: '14:00 - 16:00' }},
  { id: 16, nome: 'FLOR DE MARACUJÁ', horarios: { Terça: '13:00 - 15:00', Sexta: '13:00 - 15:00' }},
  { id: 17, nome: 'GUAMIRANGA', horarios: { Segunda: '09:00 - 11:00', Quinta: '09:00 - 11:00' }},
  { id: 18, nome: 'ILHA DA FIGUEIRA', horarios: { Quarta: '08:00 - 10:00', Sábado: '08:00 - 10:00' }},
  { id: 19, nome: 'IMIGRANTES', horarios: { Segunda: '07:00 - 09:00', Quinta: '07:00 - 09:00' }},
  { id: 20, nome: 'JACU-AÇU', horarios: { Terça: '14:00 - 16:00', Sexta: '14:00 - 16:00' }},
  { id: 21, nome: 'LOCALIDADE DIANE E LOTEAMENTO SÃO LUÍS', horarios: { Quarta: '10:00 - 12:00', Sábado: '10:00 - 12:00' }},
  { id: 22, nome: 'LOTEAMENTO SÃO FRANCISCO', horarios: { Segunda: '13:00 - 15:00', Quinta: '13:00 - 15:00' }},
  { id: 23, nome: 'MORRO COMUNIDADE DEDO GROSSO', horarios: { Segunda: '14:00 - 16:00', Quinta: '14:00 - 16:00' }},
  { id: 24, nome: 'MORRO SCHMITD', horarios: { Terça: '08:00 - 10:00', Sexta: '08:00 - 10:00' }},
  { id: 25, nome: 'MORROS (Interior)', horarios: { Quarta: '07:00 - 09:00', Sábado: '07:00 - 09:00' }},
  { id: 26, nome: 'NOVA ESPERANÇA', horarios: { Terça: '09:00 - 11:00', Sexta: '09:00 - 11:00' }},
  { id: 27, nome: 'POÇO GRANDE', horarios: { Quarta: '13:00 - 15:00', Sábado: '13:00 - 15:00' }},
  { id: 28, nome: 'PONTA COMPRIDA', horarios: { Segunda: '10:00 - 12:00', Quinta: '10:00 - 12:00' }},
  { id: 29, nome: 'PUTANGA', horarios: { Terça: '07:00 - 09:00', Sexta: '07:00 - 09:00' }},
  { id: 30, nome: 'QUATI', horarios: { Quarta: '14:00 - 16:00', Sábado: '14:00 - 16:00' }},
  { id: 31, nome: 'RECANTO FELIZ', horarios: { Segunda: '08:00 - 10:00', Quinta: '08:00 - 10:00' }},
  { id: 32, nome: 'RIBEIRÃO DO SALTO', horarios: { Terça: '13:00 - 15:00', Sexta: '13:00 - 15:00' }},
  { id: 33, nome: 'RIO BRANCO', horarios: { Quarta: '09:00 - 11:00', Sábado: '09:00 - 11:00' }},
  { id: 34, nome: 'SC 108 (Ferro Velho Venera até divisa Massaranduba)', horarios: { Segunda: '07:00 - 09:00', Quinta: '07:00 - 09:00' }},
  { id: 35, nome: 'SC-108 (Morro Schmitd até trevo Blumenau)', horarios: { Terça: '14:00 - 16:00', Sexta: '14:00 - 16:00' }},
  { id: 36, nome: 'SERENATA', horarios: { Quarta: '10:00 - 12:00', Sábado: '10:00 - 12:00' }},
  { id: 37, nome: 'TIBAJI', horarios: { Segunda: '13:00 - 15:00', Quinta: '13:00 - 15:00' }},
  { id: 38, nome: 'VILA AMIZADE', horarios: { Terça: '08:00 - 10:00', Sexta: '08:00 - 10:00' }},
  { id: 39, nome: 'VILA CAROLINA', horarios: { Quarta: '07:00 - 09:00', Sábado: '07:00 - 09:00' }},
  { id: 40, nome: 'VILA ECCEL', horarios: { Segunda: '14:00 - 16:00', Quinta: '14:00 - 16:00' }},
  { id: 41, nome: 'VILA FREITAS', horarios: { Terça: '09:00 - 11:00', Sexta: '09:00 - 11:00' }},
  { id: 42, nome: 'VILA THIBES', horarios: { Quarta: '13:00 - 15:00', Sábado: '13:00 - 15:00' }}
].sort((a, b) => a.nome.localeCompare(b.nome));

function CalendarioColeta() {
  const navigate = useNavigate();
  const [bairroSelecionado, setBairroSelecionado] = useState(null);

  const handleSelectChange = (e) => {
    const selectedId = parseInt(e.target.value);
    const bairro = BAIRROS_GUARAMIRIM.find((b) => b.id === selectedId);
    setBairroSelecionado(bairro || null);
  };

  const handleNotificarColeta = () => {
    if (!bairroSelecionado) return;
    alert(`Notificação enviada para a próxima coleta para ${bairroSelecionado.nome}`);
  };

  return (
    <div className="pagina-calendario">
      <button className="btn-voltar" onClick={() => navigate('/home')}>&lt;</button>
      <h1 className="titulo-principal">Calendário de Coleta - Guaramirim/SC</h1>


      <img
        src="/imagens/guaraxo.png"
        alt="Guaraxo Mascote"
        className="img-coleta"
      />

      <div>
        <h2>Selecione seu bairro:</h2>
        <select onChange={handleSelectChange} defaultValue="">
          <option value="" disabled>Escolha um bairro</option>
          {BAIRROS_GUARAMIRIM.map((bairro) => (
            <option key={bairro.id} value={bairro.id}>{bairro.nome}</option>
          ))}
        </select>
      </div>

      {bairroSelecionado && (
        <div className="horarios-coleta">
          <h2>Horários de Coleta no {bairroSelecionado.nome}</h2>

          <table>
            <thead>
              <tr>
                <th>Dia da Semana</th>
                <th>Horário</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(bairroSelecionado.horarios).map(([dia, horario]) => (
                <tr key={dia}>
                  <td>{dia}</td>
                  <td>{horario}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <button onClick={handleNotificarColeta} className="btn-notificar">
            Lembrar-me da Próxima Coleta
          </button>
        </div>
      )}
    </div>
  );
}

export default CalendarioColeta;
