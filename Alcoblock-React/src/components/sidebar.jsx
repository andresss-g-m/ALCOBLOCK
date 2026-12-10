
import { useState } from "react";
import logo from "../img/Logo.png";

function Sidebar({ cambiarModulo, moduloActual }) {
    const [cerrandoSesion, setCerrandoSesion] = useState(false);

    const menu = [
        { nombre: "Dashboard", icono: "fas fa-chart-line" },
        { nombre: "Gestión Empresarial", icono: "fas fa-building" },
        { nombre: "Conductores y Vehículos", icono: "fas fa-users" },
        { nombre: "Dispositivos", icono: "fas fa-microchip" },
        { nombre: "Pruebas de Alcoholemia", icono: "fas fa-wind" },
        { nombre: "Monitoreo y Alertas", icono: "fas fa-triangle-exclamation" },
        { nombre: "Analítica y Reportes", icono: "fas fa-chart-pie" },
        { nombre: "Usuarios y Roles", icono: "fas fa-user-shield" },
        { nombre: "Configuración", icono: "fas fa-gear" }
    ];

    // Cerrar sesión
    async function cerrarSesion(e) {
        e.preventDefault();

        if (cerrandoSesion) return;

        setCerrandoSesion(true);

        const token = localStorage.getItem("token");

        try {
            // Eliminar sesión del backend
            if (token) {
                const respuesta = await fetch("http://localhost:3001/logout", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ token })
                });

                if (!respuesta.ok) {
                    throw new Error("No se pudo cerrar la sesión en el servidor.");
                }
            }

        } catch (error) {
            console.error("Error al cerrar sesión:", error);

        } finally {
            // Eliminar datos de sesión del navegador
            localStorage.removeItem("token");
            localStorage.removeItem("usuarioAlcoblock");

            // Redirigir al login
            window.location.href = "/Login";
        }
    }

    return (
        <aside className="sidebar" aria-label="Menú principal">
            <div className="logo">
                <img
                    src={logo}
                    alt="Logo de ALCOBLOCK"
                    width="100"
                />

                <p className="mt-2">
                    Seguridad Vial Inteligente
                </p>
            </div>

            <nav>
                {menu.map((item) => (
                    <a
                        href="#"
                        key={item.nombre}
                        className={`menu-item ${
                            moduloActual === item.nombre ? "active" : ""
                        }`}
                        onClick={(e) => {
                            e.preventDefault();
                            cambiarModulo(item.nombre);
                        }}
                    >
                        <i className={item.icono}></i>
                        {item.nombre}
                    </a>
                ))}

                <a
                    href="/Login"
                    className="menu-item text-danger"
                    onClick={cerrarSesion}
                    aria-disabled={cerrandoSesion}
                >
                    <i className="fas fa-sign-out-alt"></i>
                    {cerrandoSesion ? "Cerrando sesión..." : "Cerrar Sesión"}
                </a>
            </nav>
        </aside>
    );
}

export default Sidebar;
