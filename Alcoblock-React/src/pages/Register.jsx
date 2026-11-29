
import React from 'react';
import "./Register.css";

function Register() {

    const handleRegister = (event) => {
        event.preventDefault();

        const message = document.getElementById('message');

        message.textContent = 'El registro requiere conectar un backend y una base de datos.';
        message.className = 'alert alert-danger';
    };

    return (
        <div className="container">
            <div className="login-container">

                <h2>ALCOBLOCK</h2>

                <div
                    id="message"
                    className="alert alert-danger d-none"
                    role="status"
                ></div>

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
                                required
                            >
                                <option value="Operador">Conductor</option>
                                <option value="Administrador">Administrador</option>
                            </select>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                        Crear Cuenta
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
