import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Conductor from "./pages/VehiculosConductores";
import Admin from "./pages/SAdmin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Conductor/>} />
        <Route path="/SAdmin" element={<Admin />} />
        <Route path="/Register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;