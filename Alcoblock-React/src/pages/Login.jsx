import { useState } from "react";
import logo from "../img/Logo.png";
import "./Login.css";

function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [selectedRole, setSelectedRole] = useState("Conductor");

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            // Enviar las credenciales al backend
            const response = await fetch("http://localhost:3001/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    correo_login: email.trim(),
                    password
                })
            });

            const data = await response.json();

            // Validar la respuesta del servidor
            if (!response.ok) {
                throw new Error(
                    data.message || "Correo o contraseña incorrectos."
                );
            }

            // Verificar que el servidor haya enviado el usuario y el token
            const usuario = data.user;

            if (!usuario || !usuario.id_rol) {
                throw new Error("El servidor no devolvió un usuario válido.");
            }

            if (!data.token) {
                throw new Error("El servidor no devolvió un token de sesión.");
            }

            const rol = Number(usuario.id_rol);

            // Validar el tipo de acceso seleccionado
            const rolCorrecto =
                (selectedRole === "Administrador" && rol === 1) ||
                (selectedRole === "Conductor" && rol === 2);

            if (!rolCorrecto) {
                // El backend ya creó la sesión; eliminarla si el rol no coincide
                try {
                    await fetch("http://localhost:3001/logout", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({ token: data.token })
                    });
                } catch (error) {
                    console.error("No se pudo cancelar la sesión:", error);
                }

                throw new Error(
                    selectedRole === "Administrador"
                        ? "Esta cuenta no tiene permisos de administrador."
                        : "Esta cuenta no corresponde al tipo de usuario seleccionado."
                );
            }

            // Guardar el token y los datos del usuario
            localStorage.setItem("token", data.token);
            localStorage.setItem(
                "usuarioAlcoblock",
                JSON.stringify(usuario)
            );

            // Redireccionar según el rol
            if (rol === 1) {
                window.location.href = "/SAdmin";
            } else {
                window.location.href = "/Conductor";
            }
        } catch (error) {
            setMessage(
                error.message || "No fue posible conectarse con el servidor."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="login-page">
            <div className="login-container">
                {/* LOGO */}
                <div className="logo-container">
                    <img
                        src={logo}
                        alt="Logo ALCOBLOCK"
                        className="Logo.png"
                        width="100"
                    />
                </div>

                {/* ENCABEZADO */}
                <div className="login-heading">
                    <h1>Bienvenido de nuevo</h1>
                    <p>Ingresa a tu cuenta para continuar</p>
                </div>

                {/* MENSAJES */}
                {message && (
                    <div className="alert alert-danger" role="alert">
                        {message}
                    </div>
                )}

                {/* FORMULARIO */}
                <form onSubmit={handleSubmit}>
                    {/* TIPO DE USUARIO */}
                    <div className="mb-4">
                        <label className="form-label">
                            Tipo de usuario
                        </label>

                        <div className="role-selector">
                            <label className="role-option">
                                <input
                                    type="radio"
                                    name="loginRole"
                                    value="Conductor"
                                    checked={selectedRole === "Conductor"}
                                    onChange={(e) =>
                                        setSelectedRole(e.target.value)
                                    }
                                />

                                <span className="role-card">
                                    <i className="fas fa-car"></i>
                                    <strong>Conductor</strong>
                                </span>
                            </label>

                            <label className="role-option">
                                <input
                                    type="radio"
                                    name="loginRole"
                                    value="Administrador"
                                    checked={selectedRole === "Administrador"}
                                    onChange={(e) =>
                                        setSelectedRole(e.target.value)
                                    }
                                />

                                <span className="role-card">
                                    <i className="fas fa-user-shield"></i>
                                    <strong>Administrador</strong>
                                </span>
                            </label>
                        </div>
                    </div>

                    {/* CORREO */}
                    <div className="mb-3 input-group-custom">
                        <label
                            htmlFor="loginEmail"
                            className="form-label"
                        >
                            Correo electrónico
                        </label>

                        <div className="input-icon">
                            <i className="fas fa-envelope"></i>

                            <input
                                type="email"
                                className="form-control"
                                id="loginEmail"
                                name="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="correo@empresa.com"
                            />
                        </div>
                    </div>

                    {/* CONTRASEÑA */}
                    <div className="mb-4 input-group-custom">
                        <label
                            htmlFor="loginPassword"
                            className="form-label"
                        >
                            Contraseña
                        </label>

                        <div className="input-icon">
                            <i className="fas fa-lock"></i>

                            <input
                                type={showPassword ? "text" : "password"}
                                className="form-control"
                                id="loginPassword"
                                name="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                placeholder="Ingresa tu contraseña"
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                aria-label={
                                    showPassword
                                        ? "Ocultar contraseña"
                                        : "Mostrar contraseña"
                                }
                            >
                                <i
                                    className={`fas ${
                                        showPassword
                                            ? "fa-eye-slash"
                                            : "fa-eye"
                                    }`}
                                ></i>
                            </button>
                        </div>
                    </div>

                    {/* BOTÓN */}
                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Verificando..." : "Iniciar sesión"}
                        {!loading && (
                            <i className="fas fa-arrow-right"></i>
                        )}
                    </button>

                    {/* REGISTRO */}
                    <div className="toggle-link">
                        ¿No tienes cuenta?{" "}
                        <a href="/register">Regístrate aquí</a>
                    </div>
                </form>

                {/* PIE */}
                <div className="login-footer">
                    <span>ALCOBLOCK</span>
                    <p>Sistema inteligente de gestión y control de flotas</p>
                </div>
            </div>
        </main>
    );
}

export default Login;