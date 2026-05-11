import  Home  from "./pages/Home/Home.jsx";
import  Sobre  from "./pages/Sobre/Sobre.jsx";
import  Contato  from "./pages/Contato/Contato.jsx";
import  Footer  from "./components/Footer/Footer.jsx";
import  Navbar  from "./components/Navbar/Navbar.jsx";
import  Servicos  from "./pages/Servicos/Servicos.jsx";
import  NotFound  from "./pages/NotFound/NotFound.jsx";
import  Extra  from "./pages/Extra/Extra.jsx";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import "./App.module.css";

function App() {
  return (
      <BrowserRouter>
          <Navbar></Navbar>
          <main style={{ minHeight: '80vh', padding: '20px'}}>
              <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/sobre" element={<Sobre />} />
                  <Route path="/contato" element={<Contato />} />
                  <Route path="/servicos" element={<Servicos />} />
                  <Route path="/extra" element={<Extra />} />
                  <Route path="*" element={<NotFound />} />
              </Routes>
          </main>
          <Footer />
      </BrowserRouter>
  );
}

export default App;
