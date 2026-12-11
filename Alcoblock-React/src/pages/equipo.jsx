
import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../img/Ícono de alcoholímetro azul con lectura 0.0.png";
import videoEquipo from "../img/WhatsApp Video 2026-11-28 at 8.42.44 PM.mp4";
import "./equipo.css";

function Equipo() {

    const [menuOpen, setMenuOpen] = useState(false);
    const [solutionsOpen, setSolutionsOpen] = useState(false);

    /* Cerrar menú */
    const closeMenu = () => {
        setMenuOpen(false);
        setSolutionsOpen(false);
    };

    /* Menú hamburguesa */
    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
        setSolutionsOpen(false);
    };

    /* Menú de soluciones */
    const toggleSolutions = () => {
        setSolutionsOpen(!solutionsOpen);
    };

    return (
        <>
            {/* Navbar */}
            <header className="navbar">

                {/* Logo */}
                <Link to="/#inicio" className="logo" onClick={closeMenu}>
                    <img
                        src={logo}
                        alt="Alcoblock"
                        className="logo-image"
                    />

                    <span className="logo-text">Alcoblock</span>
                </Link>

                {/* Menú hamburguesa */}
                <button
                    className="hamburger"
                    type="button"
                    aria-label="Abrir menú"
                    aria-expanded={menuOpen}
                    aria-controls="navMenu"
                    onClick={toggleMenu}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                {/* Navegación principal */}
                <nav
                    className={`nav-menu ${menuOpen ? "active" : ""}`}
                    id="navMenu"
                    aria-label="Navegación principal"
                >

                    {/* Inicio */}
                    <Link
                        to="/#inicio"
                        className="nav-link"
                        onClick={closeMenu}
                    >
                        Inicio
                    </Link>

                    {/* Soluciones */}
                    <div className="nav-item dropdown">

                        <button
                            className="nav-link dropdown-toggle"
                            type="button"
                            aria-expanded={solutionsOpen}
                            onClick={toggleSolutions}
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
                        <div className={`dropdown-menu ${solutionsOpen ? "show" : ""}`}>

                            <Link to="/#solucion" onClick={closeMenu}>
                                Nuestra solución
                            </Link>

                            <Link to="/#funcionalidades" onClick={closeMenu}>
                                Funcionalidades
                            </Link>

                            <Link to="/#seguridad" onClick={closeMenu}>
                                Seguridad operacional
                            </Link>

                            <Link to="/#tecnologia" onClick={closeMenu}>
                                Tecnología integrada
                            </Link>

                            <Link to="/#roles" onClick={closeMenu}>
                                Gestión de usuarios y roles
                            </Link>

                        </div>
                    </div>

                    {/* Contacto */}
                    <Link
                        to="/#contacto"
                        className="nav-link"
                        onClick={closeMenu}
                    >
                        Contacto
                    </Link>

                    {/* Nuestro equipo */}
                    <Link
                        to="/equipo"
                        className="nav-link equipo-active"
                        aria-current="page"
                        onClick={closeMenu}
                    >
                        Nuestro equipo
                    </Link>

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

                {/* Presentación del equipo */}
                <section className="team-hero">

                    <div className="team-hero-content">

                        <span className="section-label">
                            CONOCE NUESTRO EQUIPO
                        </span>

                        <h1>
                            <span>Un equipo comprometido</span>
                            <span>con la seguridad y la tecnología.</span>
                        </h1>

                        <p>
                            Somos un equipo enfocado en desarrollar soluciones
                            tecnológicas para fortalecer la gestión del talento
                            humano y la seguridad operacional en las empresas
                            de transporte.
                        </p>

                        <a href="#proyecto" className="primary-action">
                            Conoce nuestro proyecto
                        </a>

                    </div>
                </section>

                {/* Objetivo general */}
                <section className="team-objective-section" id="proyecto">

                    <div className="team-section-heading">

                        <span className="section-label">
                            NUESTRO PROYECTO
                        </span>

                        <h2>
                            <span>¿Qué buscamos lograr?</span>
                        </h2>

                    </div>

                    <div className="team-objective-card">

                        <div className="team-objective-number">
                            01
                        </div>

                        <div className="team-objective-content">

                            <h3>Objetivo general</h3>

                            <p>
                                Desarrollar un sistema de información para gestionar
                                y controlar de manera eficiente los procesos relacionados
                                con vehículos y pruebas de alcoholemia mediante el
                                registro y manejo de la información en empresas con
                                conductores.
                            </p>

                        </div>
                    </div>
                </section>

                {/* Misión, visión y propósito */}
                <section className="team-values-section">

                    <div className="team-section-heading">

                        <span className="section-label">
                            NUESTRA IDENTIDAD
                        </span>

                        <h2>
                            <span>Lo que nos define</span>
                        </h2>

                        <p>
                            Los principios que orientan nuestro trabajo y el desarrollo
                            de Alcoblock.
                        </p>

                    </div>

                    <div className="team-values-grid">

                        {/* Misión */}
                        <article className="team-value-card">

                            <span className="team-card-number">01</span>

                            <h3>Misión</h3>

                            <p>
                                Desarrollar una solución tecnológica que facilite
                                la gestión de vehículos, conductores y pruebas de
                                alcoholemia, proporcionando información organizada
                                y confiable para apoyar los procesos de control
                                y seguridad operacional.
                            </p>

                        </article>

                        {/* Visión */}
                        <article className="team-value-card">

                            <span className="team-card-number">02</span>

                            <h3>Visión</h3>

                            <p>
                                Consolidar a Alcoblock como una herramienta de
                                referencia para la gestión y el seguimiento de
                                procesos relacionados con la seguridad de los
                                conductores y vehículos en empresas de transporte.
                            </p>

                        </article>

                        {/* Propósito */}
                        <article className="team-value-card">

                            <span className="team-card-number">03</span>

                            <h3>Propósito</h3>

                            <p>
                                Contribuir a una cultura de prevención,
                                responsabilidad y seguridad mediante el uso
                                de herramientas digitales que permitan administrar
                                información y apoyar la toma de decisiones.
                            </p>

                        </article>

                    </div>
                </section>

                {/* Video del proyecto */}
                <section className="team-video-section">

                    <div className="team-section-heading">

                        <span className="section-label">
                            CONÓCENOS
                        </span>

                        <h2>
                            <span>Conoce más sobre Alcoblock</span>
                        </h2>

                        <p>
                            Una presentación de nuestra propuesta, nuestro trabajo
                            y lo que queremos aportar.
                        </p>

                    </div>

                    <div className="team-video-wrapper">

                        <video controls playsInline preload="metadata">

                            <source
                                src={videoEquipo}
                                type="video/mp4"
                            />

                            Tu navegador no permite reproducir este video.

                        </video>

                    </div>
                </section>

            </main>

            {/* Footer */}
            <footer className="footer">

                <Link to="/#inicio" className="footer-logo">
                    Alcoblock
                </Link>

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

export default Equipo;
