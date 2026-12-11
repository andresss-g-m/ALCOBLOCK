import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../img/Ícono de alcoholímetro azul con lectura 0.0.png";
import "./inicio.css";

function Inicio() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [solutionsOpen, setSolutionsOpen] = useState(false);
    const [contactOpen, setContactOpen] = useState(false);
    const [contactType, setContactType] = useState("");
    const [contactStatus, setContactStatus] = useState("");

    const solutionsRef = useRef(null);

    // Cerrar el menú de soluciones al hacer clic fuera.
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                solutionsRef.current &&
                !solutionsRef.current.contains(event.target)
            ) {
                setSolutionsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Cerrar los menús de navegación.
    const closeMenu = () => {
        setMenuOpen(false);
        setSolutionsOpen(false);
    };

    // Abrir el formulario de contacto.
    const openContact = () => {
        closeMenu();
        setContactOpen(true);
        setContactStatus("");
    };

    // Cerrar el formulario de contacto.
    const closeContact = () => {
        setContactOpen(false);
    };

    // Validar el formulario de contacto.
    const handleContactSubmit = (event) => {
        event.preventDefault();

        setContactStatus(
            "Formulario validado correctamente. Próximamente conectaremos el envío de mensajes."
        );
    };

    return (
        <>
            {/* Barra de navegación */}
            <header className="navbar">

                {/* Logo */}
                <a href="#inicio" className="logo" onClick={closeMenu}>
                    <img
                        src={logo}
                        alt="Alcoblock"
                        className="logo-image"
                    />
                    <span className="logo-text">Alcoblock</span>
                </a>

                {/* Menú móvil */}
                <button
                    className={`hamburger ${menuOpen ? "active" : ""}`}
                    id="hamburger"
                    type="button"
                    aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={menuOpen}
                    aria-controls="navMenu"
                    onClick={() => {
                        setMenuOpen(!menuOpen);
                        setSolutionsOpen(false);
                    }}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                {/* Navegación principal */}
                <nav
                    className={`nav-menu ${menuOpen ? "mobile-open" : ""}`}
                    id="navMenu"
                    aria-label="Navegación principal"
                >
                    {/* Inicio */}
                    <a
                        href="#inicio"
                        className="nav-link"
                        onClick={closeMenu}
                    >
                        Inicio
                    </a>

                    {/* Soluciones */}
                    <div
                        ref={solutionsRef}
                        className={`nav-item dropdown ${solutionsOpen ? "active" : ""}`}
                        id="solutionsDropdown"
                    >
                        <button
                            className="nav-link dropdown-toggle"
                            type="button"
                            aria-expanded={solutionsOpen}
                            aria-controls="newsDropdown"
                            onClick={() => setSolutionsOpen(!solutionsOpen)}
                        >
                            <span>Soluciones</span>

                            <svg
                                className="chevron"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    d="m6 9 6 6 6-6"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>

                        {/* Opciones de soluciones */}
                        <div className="dropdown-menu" id="newsDropdown">
                            <a href="#solucion" onClick={closeMenu}>
                                Nuestra solución
                            </a>

                            <a href="#funcionalidades" onClick={closeMenu}>
                                Funcionalidades
                            </a>

                            <a href="#seguridad" onClick={closeMenu}>
                                Seguridad operacional
                            </a>

                            <a href="#tecnologia" onClick={closeMenu}>
                                Tecnología integrada
                            </a>

                            <a href="#roles" onClick={closeMenu}>
                                Gestión de usuarios y roles
                            </a>
                        </div>
                    </div>

                    {/* Contacto */}
                    <a
                        href="#contacto"
                        className="nav-link"
                        onClick={closeMenu}
                    >
                        Contacto
                    </a>

                    {/* Nuestro equipo*/}
                    <a
                        href="/pages/equipo.jsx"
                        className="nav-link"
                        onClick={closeMenu}
                    >
                        Nuestro equipo
                    </a>

                    {/* Iniciar sesión */}
                    <Link
                        to="/Login"
                        className="login-button"
                        onClick={closeMenu}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                        >
                            <circle
                                cx="12"
                                cy="8"
                                r="4"
                                stroke="currentColor"
                                strokeWidth="1.6"
                            />

                            <path
                                d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                            />
                        </svg>

                        <span>Iniciar sesión</span>
                    </Link>
                </nav>
            </header>

            {/* Contenido principal */}
            <main>

                {/* Inicio */}
                <section className="hero" id="inicio">
                    <div className="hero-content">

                        <h1>
                            <span>La seguridad de tus conductores,</span>
                            <span>en un solo lugar.</span>
                        </h1>

                        <p className="hero-description">
                            Alcoblock es un sistema de información diseñado para
                            gestionar el talento humano del sector transporte,
                            facilitar el control de conductores y fortalecer
                            la seguridad operacional mediante tecnología integrada.
                        </p>

                        {/* Acciones principales */}
                        <div className="hero-actions">
                            <a href="#solucion" className="primary-action">
                                Conoce Alcoblock
                            </a>

                            <a
                                href="#funcionalidades"
                                className="secondary-action"
                            >
                                Explorar funcionalidades
                            </a>
                        </div>

                    </div>
                </section>

                {/* Quiénes somos */}
                <section className="about-section" id="nosotros">

                    <div className="section-heading">

                        <span className="section-label">
                            QUIÉNES SOMOS
                        </span>

                        <h2>
                            <span>Tecnología para una gestión</span>
                            <span>más organizada y segura.</span>
                        </h2>

                    </div>

                    <div className="about-content">

                        <p>
                            Alcoblock es una propuesta de sistema de información
                            orientada al talento humano de empresas de transporte,
                            especialmente a la administración y control de conductores
                            de buses.
                        </p>

                        <p>
                            Su propósito es centralizar la información, facilitar
                            los procesos administrativos y aportar herramientas
                            tecnológicas que contribuyan a la prevención de riesgos
                            durante la operación.
                        </p>

                    </div>
                </section>

                {/* Nuestra solución */}
                <section className="solution-section" id="solucion">

                    <div className="section-heading">

                        <span className="section-label">
                            NUESTRA SOLUCIÓN
                        </span>

                        <h2>
                            <span>Todo lo relacionado con tus conductores,</span>
                            <span>organizado en un mismo sistema.</span>
                        </h2>

                        <p>
                            Una plataforma que conecta la gestión de información
                            del personal con herramientas enfocadas en la
                            seguridad y el control operacional.
                        </p>

                    </div>

                    {/* Funcionalidades del sistema */}
                    <div className="solution-grid">

                        <article
                            className="solution-card"
                            id="funcionalidades"
                        >
                            <span className="card-number">01</span>

                            <h3>Gestión de conductores</h3>

                            <p>
                                Consulta, registro y administración de la
                                información de los conductores de la empresa,
                                facilitando el acceso y control de sus datos.
                            </p>
                        </article>

                        <article className="solution-card" id="roles">
                            <span className="card-number">02</span>

                            <h3>Gestión de usuarios y roles</h3>

                            <p>
                                Organización de accesos para administradores
                                de empresas y superadministradores, de acuerdo
                                con sus responsabilidades dentro del sistema.
                            </p>
                        </article>

                        <article className="solution-card" id="tecnologia">
                            <span className="card-number">03</span>

                            <h3>Información centralizada</h3>

                            <p>
                                Un espacio digital para mantener organizada
                                la información del talento humano y facilitar
                                los procesos de consulta y administración.
                            </p>
                        </article>

                        <article className="solution-card" id="seguridad">
                            <span className="card-number">04</span>

                            <h3>Seguridad operacional</h3>

                            <p>
                                Integración de un alcoholímetro que permite
                                realizar verificaciones de alcohol antes del
                                encendido del bus, como medida preventiva.
                            </p>
                        </article>

                    </div>
                </section>

                {/* Alcoholímetro */}
                <section className="safety-section">

                    <div className="safety-content">

                        <span className="section-label">
                            TECNOLOGÍA PREVENTIVA
                        </span>

                        <h2>
                            <span>Una decisión antes de arrancar</span>
                            <span>puede marcar la diferencia.</span>
                        </h2>

                        <p>
                            Alcoblock contempla la integración de un alcoholímetro
                            conectado al sistema de encendido del vehículo.
                            Si se detecta alcohol por encima del nivel establecido,
                            el mecanismo impide el encendido del bus, contribuyendo
                            a prevenir situaciones de riesgo.
                        </p>

                        <a href="#contacto" className="safety-link">
                            Conoce nuestro enfoque
                        </a>

                    </div>

                    {/* Gráfico de seguridad */}
                    <div className="safety-graphic">

                        <div className="safety-circle">

                            <div className="safety-inner">

                                <svg viewBox="0 0 24 24" fill="none">
                                    <path
                                        d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3Z"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinejoin="round"
                                    />

                                    <path
                                        d="m8.5 12 2.3 2.3 4.7-5"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>

                                <span>PREVENCIÓN</span>

                            </div>
                        </div>

                        <div className="safety-caption">
                            <span className="safety-dot"></span>

                            <span>
                                Verificación previa a la operación
                            </span>
                        </div>

                    </div>
                </section>

                {/* Contacto */}
                <section className="contact-section" id="contacto">

                    <h2>
                        <span>Una nueva forma de gestionar</span>
                        <span>la seguridad de tus conductores.</span>
                    </h2>

                    <p>
                        Conoce cómo Alcoblock integra la gestión de talento humano
                        y la tecnología preventiva en una sola propuesta.
                    </p>

                    <button
                        type="button"
                        className="primary-action"
                        id="openContactModal"
                        onClick={openContact}
                    >
                        Contáctanos
                    </button>

                </section>

                {/* Modal de contacto */}
                <div
                    className="contact-modal"
                    id="contactModal"
                    aria-hidden={!contactOpen}
                >

                    {/* Fondo del modal */}
                    <div
                        className="contact-modal-overlay"
                        id="closeContactOverlay"
                        onClick={closeContact}
                    ></div>

                    <div
                        className="contact-modal-content"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="contactModalTitle"
                    >

                        {/* Cerrar modal */}
                        <button
                            type="button"
                            className="contact-modal-close"
                            id="closeContactModal"
                            aria-label="Cerrar formulario"
                            onClick={closeContact}
                        >
                            &times;
                        </button>

                        {/* Encabezado */}
                        <div className="contact-modal-header">

                            <span className="contact-modal-label">
                                HABLEMOS
                            </span>

                            <h2 id="contactModalTitle">
                                Conecta con Alcoblock
                            </h2>

                            <p>
                                Cuéntanos qué necesitas. Nuestro equipo recibirá
                                tu mensaje y podrá ponerse en contacto contigo.
                            </p>

                        </div>

                        {/* Formulario */}
                        <form
                            id="contactForm"
                            onSubmit={handleContactSubmit}
                        >

                            {/* Tipo de contacto */}
                            <div className="contact-form-group">

                                <label htmlFor="contactType">
                                    ¿Cómo te contactamos?
                                </label>

                                <select
                                    id="contactType"
                                    name="tipo_contacto"
                                    value={contactType}
                                    onChange={(event) =>
                                        setContactType(event.target.value)
                                    }
                                    required
                                >
                                    <option value="">
                                        Selecciona una opción
                                    </option>

                                    <option value="Empresa">
                                        Represento una empresa
                                    </option>

                                    <option value="Persona">
                                        Soy una persona particular
                                    </option>
                                </select>

                            </div>

                            {/* Datos personales */}
                            <div className="contact-form-grid">

                                <div className="contact-form-group">

                                    <label htmlFor="contactName">
                                        Nombre completo
                                    </label>

                                    <input
                                        type="text"
                                        id="contactName"
                                        name="nombre"
                                        placeholder="Tu nombre"
                                        required
                                    />

                                </div>

                                {/* Datos de empresa */}
                                {contactType === "Empresa" && (
                                    <div
                                        className="contact-form-group"
                                        id="companyField"
                                    >
                                        <label htmlFor="contactCompany">
                                            Nombre de la empresa
                                        </label>

                                        <input
                                            type="text"
                                            id="contactCompany"
                                            name="empresa"
                                            placeholder="Nombre de tu empresa"
                                            required
                                        />
                                    </div>
                                )}

                                <div className="contact-form-group">

                                    <label htmlFor="contactEmail">
                                        Correo electrónico
                                    </label>

                                    <input
                                        type="email"
                                        id="contactEmail"
                                        name="email"
                                        placeholder="correo@ejemplo.com"
                                        required
                                    />

                                </div>

                                <div className="contact-form-group">

                                    <label htmlFor="contactPhone">
                                        Teléfono
                                    </label>

                                    <input
                                        type="tel"
                                        id="contactPhone"
                                        name="telefono"
                                        placeholder="Tu número de contacto"
                                        required
                                    />

                                </div>

                            </div>

                            {/* Motivo del contacto */}
                            <div className="contact-form-group">

                                <label htmlFor="contactSubject">
                                    Motivo del contacto
                                </label>

                                <select
                                    id="contactSubject"
                                    name="motivo"
                                    required
                                >
                                    <option value="">
                                        Selecciona un motivo
                                    </option>

                                    <option value="Solicitar información">
                                        Solicitar información
                                    </option>

                                    <option value="Solicitar una demostración">
                                        Solicitar una demostración
                                    </option>

                                    <option value="Interés empresarial">
                                        Interés empresarial
                                    </option>

                                    <option value="Alianzas y colaboraciones">
                                        Alianzas y colaboraciones
                                    </option>

                                    <option value="Otro">
                                        Otro
                                    </option>
                                </select>

                            </div>

                            {/* Mensaje */}
                            <div className="contact-form-group">

                                <label htmlFor="contactMessage">
                                    Mensaje
                                </label>

                                <textarea
                                    id="contactMessage"
                                    name="mensaje"
                                    rows="4"
                                    placeholder="Cuéntanos cómo podemos ayudarte..."
                                    required
                                ></textarea>

                            </div>

                            {/* Protección antispam */}
                            <input
                                type="text"
                                name="_honey"
                                className="contact-honey"
                                tabIndex="-1"
                                autoComplete="off"
                            />

                            <input
                                type="hidden"
                                name="_subject"
                                value="Nuevo mensaje de contacto - Alcoblock"
                            />

                            <input
                                type="hidden"
                                name="_template"
                                value="table"
                            />

                            {/* Envío del formulario */}
                            <button
                                type="submit"
                                className="contact-submit"
                                id="contactSubmit"
                            >
                                Enviar mensaje
                                <span aria-hidden="true">→</span>
                            </button>

                            {/* Estado del formulario */}
                            <p
                                className={`contact-form-status ${contactStatus ? "success" : ""}`}
                                id="contactStatus"
                                role="status"
                                aria-live="polite"
                            >
                                {contactStatus}
                            </p>

                            {/* Aviso de privacidad */}
                            <p className="contact-privacy">
                                Tu información será utilizada únicamente para
                                atender tu solicitud de contacto.
                            </p>

                        </form>
                    </div>
                </div>
            </main>

            {/* Pie de página */}
            <footer className="footer">

                <a href="#inicio" className="footer-logo">
                    Alcoblock
                </a>

                <p>
                    Sistema de información para la gestión de talento humano
                    y seguridad operacional.
                </p>

                <span className="copyright">
                    © 2026 Alcoblock. Todos los derechos reservados.
                </span>

            </footer>
        </>
    );
}

export default Inicio;