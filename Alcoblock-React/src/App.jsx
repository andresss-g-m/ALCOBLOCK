import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Conductor from "./pages/VehiculosConductores";
import Admin from "./pages/SAdmin";
import Inicio from "./pages/inicio";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>

      <Route path="/" element={<Inicio/>} />
      <Route path="/Conductor" element={<Conductor/>} />
      <Route path="/SAdmin" element={<Admin />} />
      <Route path="/Register" element={<Register />} />
      <Route path="/Login" element={<Login />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;