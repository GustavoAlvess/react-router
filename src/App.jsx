import  Home  from "./pages/Home/Home.jsx";
import  Sobre  from "./pages/Sobre/Sobre.jsx";
import  Contato  from "./pages/Contato/Contato.jsx";
import  Footer  from "./components/Footer/Footer.jsx";
import  Navbar  from "./components/Navbar/Navbar.jsx";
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
              </Routes>
          </main>
          <Footer />
      </BrowserRouter>
  );
}

export default App;
