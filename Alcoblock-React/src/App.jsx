
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Register from "./pages/Register";
import Conductor from "./pages/VehiculosConductores";
import Admin from "./pages/SAdmin";
import Inicio from "./pages/inicio";
import Equipo from "./pages/equipo";
import Login from "./pages/Login";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Página principal */}
                <Route path="/" element={<Inicio />} />

                {/* Nuestro equipo */}
                <Route path="/equipo" element={<Equipo />} />

                {/* Redirección */}
                <Route
                    path="/pages/equipo.jsx"
                    element={<Navigate to="/equipo" replace />}
                />

                {/* Paneles */}
                <Route path="/Conductor" element={<Conductor />} />
                <Route path="/SAdmin" element={<Admin />} />

                {/* Acceso */}
                <Route path="/Register" element={<Register />} />
                <Route path="/Login" element={<Login />} />

                {/* Página no encontrada */}
                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
