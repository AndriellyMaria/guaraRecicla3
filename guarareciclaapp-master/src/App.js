import {Routes, Route } from 'react-router-dom'
import Login from './pages/login'
import Home from './pages/home'
import Calendario from './pages/calendario'
import Mapa from './pages/mapa'
import Social from './pages/social'
import Guaraxo from './pages/guaraxo'
import './assets/css/base.css';
import './assets/css/layout.css';
import './assets/css/components.css';
 
 
function App() {
  return (
    <>
     
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/calendario" element={<Calendario />} />
        <Route path="/mapa" element={<Mapa />} />
        <Route path="/social" element={<Social />} />
        <Route path="/guaraxo" element={<Guaraxo />} />
      </Routes>
    </>
  );
}
 
export default App