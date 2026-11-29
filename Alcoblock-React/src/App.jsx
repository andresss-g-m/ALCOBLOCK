import { BrowserRouter, Routes, Route } from "react-router-dom";

import Conductor from "./pages/VehiculosConductores";
import Admin from "./pages/SAdmin";
import Inicio from "./pages/inicio";

function App() {
  return (
    <BrowserRouter>
      <Routes>
      <Route path="/Inicio" element={<Inicio/>} />
      <Route path="/Conductor" element={<Conductor/>} />
      <Route path="/SAdmin" element={<Admin />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;