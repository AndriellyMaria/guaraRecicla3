import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase, ref, get, set, child } from "firebase/database";
import '../assets/css/pages/login.css';


// Configuração Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBz965wo9uARgvnynsSflhu5aCLxHn8YZA",
  authDomain: "guararecicla.firebaseapp.com",
  databaseURL: "https://guararecicla-default-rtdb.firebaseio.com", // <== IMPORTANTE
  projectId: "guararecicla",
  storageBucket: "guararecicla.firebasestorage.app",
  messagingSenderId: "1012637024233",
  appId: "1:1012637024233:web:322ead4592e92d158e9578",
  measurementId: "G-Y6GYE49RE7"
};


// Inicializa Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

function Login() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [usuariosCadastrados, setUsuariosCadastrados] = useState({});
  const [modoCriarConta, setModoCriarConta] = useState(false);
  const [novoUsuario, setNovoUsuario] = useState({
    usuario: '',
    senha: '',
    confirmarSenha: ''
  });

  // Carrega todos os usuários do banco
  const carregarUsuarios = async () => {
    try {
      const dbRef = ref(db);
      const snapshot = await get(child(dbRef, "usuarios"));
      if (snapshot.exists()) {
        setUsuariosCadastrados(snapshot.val());
      } else {
        setUsuariosCadastrados({});
      }
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
    }
  };

  useEffect(() => {
    carregarUsuarios();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErro('');

    const dados = usuariosCadastrados[usuario];

    if (dados && dados.senha === senha) {
      localStorage.setItem('usuarioLogado', usuario);
      navigate('/home');
    } else {
      setErro('Usuário ou senha incorretos');
    }
  };

  const handleCriarConta = async (e) => {
    e.preventDefault();
    setErro('');

    if (novoUsuario.senha !== novoUsuario.confirmarSenha) {
      setErro('As senhas não coincidem');
      return;
    }

    if (novoUsuario.senha.length < 6) {
      setErro('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    if (usuariosCadastrados[novoUsuario.usuario]) {
      setErro('Este nome de usuário já está em uso');
      return;
    }

    const senhaRepetida = Object.values(usuariosCadastrados).some(u => u.senha === novoUsuario.senha);
    if (senhaRepetida) {
      setErro('Esta senha já está sendo usada por outro usuário.');
      return;
    }

    try {
      await set(ref(db, `usuarios/${novoUsuario.usuario}`), {
        senha: novoUsuario.senha
      });
      setErro('Conta criada com sucesso! Faça login.');
      setModoCriarConta(false);
      carregarUsuarios(); // atualiza lista
    } catch (error) {
      setErro('Erro ao criar conta. Tente novamente.');
      console.error(error);
    }
  };

  const handleChangeNovoUsuario = (e) => {
    const { name, value } = e.target;
    setNovoUsuario(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="login-container">
      <h1>{modoCriarConta ? 'Criar Conta' : ''}</h1>
      {erro && <div className="erro-mensagem">{erro}</div>}

      {modoCriarConta ? (
        <form onSubmit={handleCriarConta}>
          <div>
            <label>Novo Usuário:</label>
            <input
              type="text"
              name="usuario"
              placeholder="Escolha um nome de usuário"
              value={novoUsuario.usuario}
              onChange={handleChangeNovoUsuario}
              required
            />
          </div>
          <div>
            <label>Senha:</label>
            <input
              type="password"
              name="senha"
              placeholder="Digite sua senha (mínimo 6 caracteres)"
              value={novoUsuario.senha}
              onChange={handleChangeNovoUsuario}
              required
            />
          </div>
          <div>
            <label>Confirmar Senha:</label>
            <input
              type="password"
              name="confirmarSenha"
              placeholder="Confirme sua senha"
              value={novoUsuario.confirmarSenha}
              onChange={handleChangeNovoUsuario}
              required
            />
          </div>

          <div className="botoes-lado-a-lado">
            <button type="submit" className="btn-secundario">Criar Conta</button>
            <button type="button" onClick={() => setModoCriarConta(false)} className="btn-secundario">
              Voltar para Login
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleLogin}>
          <div>
            <label>Usuário:</label>
            <input
              type="text"
              placeholder="Digite seu usuário"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Senha:</label>
            <input
              type="password"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <div className="botoes-lado-a-lado">
            <button type="submit" className="btn-secundario">Entrar</button>
            <button type="button" onClick={() => setModoCriarConta(true)} className="btn-secundario">
              Criar Conta
            </button>
          </div>
        </form>
      )}
    </div>
  );
}


export default Login;
