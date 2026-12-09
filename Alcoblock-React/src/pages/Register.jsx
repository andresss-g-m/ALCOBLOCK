
import React, { useEffect, useState } from "react";
import "./Register.css";

function Register() {
    const [empresas, setEmpresas] = useState([]);
    const [sedes, setSedes] = useState([]);

    const [formData, setFormData] = useState({
        nombre: "",
        email: "",
        password: "",
        rol: "Operador",
        id_empresa: "",
        id_sede: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const cargarDatos = async () => {
            try {
                const respuestaEmpresas = await fetch(
                    "http://localhost:3001/empresa"
                );

                const respuestaSedes = await fetch(
                    "http://localhost:3001/sede"
                );

                if (!respuestaEmpresas.ok || !respuestaSedes.ok) {
                    throw new Error("No se pudieron cargar las empresas y sedes.");
                }

                const datosEmpresas = await respuestaEmpresas.json();
                const datosSedes = await respuestaSedes.json();

                setEmpresas(datosEmpresas);
                setSedes(datosSedes);
            } catch (err) {
                setMessage("Error al cargar empresas y sedes.");
                setError(true);
            }
        };

        cargarDatos();
    }, []);

    const sedesFiltradas = sedes.filter(
        sede => String(sede.Id_empresa) === String(formData.id_empresa)
    );

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData(prev => ({
            ...prev,
            [name]: value,
            ...(name === "id_empresa" ? { id_sede: "" } : {})
        }));
    };

    const handleRegister = async (event) => {
        event.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            const respuesta = await fetch("http://localhost:3001/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(datos.message || "No se pudo crear la cuenta.");
            }

            setMessage("Cuenta creada correctamente. Ya puedes iniciar sesión.");
            setError(false);

            setFormData({
                nombre: "",
                email: "",
                password: "",
                rol: "Operador",
                id_empresa: "",
                id_sede: ""
            });

        } catch (err) {
            setMessage(err.message || "Error al registrar el usuario.");
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="login-container">

                <h2>ALCOBLOCK</h2>

                {message && (
                    <div
                        className={`alert ${error ? "alert-danger" : "alert-success"}`}
                        role="status"
                    >
                        {message}
                    </div>
                )}

                <form id="registerForm" onSubmit={handleRegister}>

                    <div className="mb-3 input-group-custom">
                        <label htmlFor="registerName" className="form-label">
                            Nombre Completo
                        </label>

                        <div className="input-icon">
                            <i className="fas fa-user"></i>

                            <input
                                type="text"
                                className="form-control"
                                id="registerName"
                                name="nombre"
                                value={formData.nombre}
                                onChange={handleChange}
                                required
                                placeholder="Ej. Juan Pérez"
                            />
                        </div>
                    </div>

                    <div className="mb-3 input-group-custom">
                        <label htmlFor="registerEmail" className="form-label">
                            Correo Electrónico
                        </label>

                        <div className="input-icon">
                            <i className="fas fa-envelope"></i>

                            <input
                                type="email"
                                className="form-control"
                                id="registerEmail"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="correo@empresa.com"
                            />
                        </div>
                    </div>

                    <div className="mb-3 input-group-custom">
                        <label htmlFor="registerPassword" className="form-label">
                            Contraseña
                        </label>

                        <div className="input-icon">
                            <i className="fas fa-lock"></i>

                            <input
                                type="password"
                                className="form-control"
                                id="registerPassword"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                minLength={6}
                                required
                                placeholder="Mínimo 6 caracteres"
                            />
                        </div>
                    </div>

                    <div className="mb-3 input-group-custom">
                        <label htmlFor="registerRole" className="form-label">
                            Rol Designado
                        </label>

                        <div className="input-icon">
                            <i className="fas fa-user-shield"></i>

                            <select
                                className="form-select"
                                id="registerRole"
                                name="rol"
                                value={formData.rol}
                                onChange={handleChange}
                                required
                            >
                                <option value="Operador">Conductor</option>
                                <option value="Administrador">Administrador</option>
                            </select>
                        </div>
                    </div>

                    <div className="mb-3 input-group-custom">
                        <label htmlFor="registerCompany" className="form-label">
                            Empresa
                        </label>

                        <div className="input-icon">
                            <i className="fas fa-building"></i>

                            <select
                                className="form-select"
                                id="registerCompany"
                                name="id_empresa"
                                value={formData.id_empresa}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Selecciona una empresa</option>

                                {empresas.map(empresa => (
                                    <option
                                        key={empresa.id_empresa}
                                        value={empresa.id_empresa}
                                    >
                                        {empresa.emp_nombre_comercial}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="mb-3 input-group-custom">
                        <label htmlFor="registerSite" className="form-label">
                            Sede
                        </label>

                        <div className="input-icon">
                            <i className="fas fa-map-marker-alt"></i>

                            <select
                                className="form-select"
                                id="registerSite"
                                name="id_sede"
                                value={formData.id_sede}
                                onChange={handleChange}
                                required
                                disabled={!formData.id_empresa}
                            >
                                <option value="">Selecciona una sede</option>

                                {sedesFiltradas.map(sede => (
                                    <option
                                        key={sede.id_Sede}
                                        value={sede.id_Sede}
                                    >
                                        {sede.sed_Nombre_sede}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? "Creando cuenta..." : "Crear Cuenta"}
                    </button>

                    <div className="toggle-link">
                        ¿Ya tienes una cuenta?
                        <a href="/"> Inicia Sesión</a>
                    </div>

                </form>

            </div>
        </div>
    );
}

export default Register;
