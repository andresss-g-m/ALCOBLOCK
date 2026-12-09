
const jsonServer = require("json-server");
const bcrypt = require("bcryptjs");
const path = require("path");
const crypto = require("crypto");

// Crear servidor y base de datos
const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));

// Crear colecciones si no existen
router.db.defaults({
    sessions: [],
    users: [],
    persona: [],
    conductor: [],
    empresa: [],
    sede: []
}).write();

// Configurar servidor
server.use(jsonServer.defaults());
server.use(jsonServer.bodyParser);

// Generar identificadores
function siguienteId(coleccion, campo) {
    const registros = router.db.get(coleccion).value() || [];

    return registros.reduce((mayor, registro) => {
        return Math.max(mayor, Number(registro[campo]) || 0);
    }, 0) + 1;
}

// REGISTRO DE USUARIOS
async function registrarUsuario(req, res) {
    let idPersonaCreada = null;
    let idUsuarioCreado = null;
    let idConductorCreado = null;

    try {
        const {
            nombre,
            email,
            password,
            rol,
            id_empresa,
            id_sede
        } = req.body || {};

        const correo = typeof email === "string"
            ? email.trim().toLowerCase()
            : "";

        const nombreCompleto = typeof nombre === "string"
            ? nombre.trim()
            : "";

        const empresaId = Number(id_empresa);
        const sedeId = Number(id_sede);

        // Validar campos
        if (
            !nombreCompleto ||
            !correo ||
            !password ||
            !rol ||
            !id_empresa ||
            !id_sede
        ) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios."
            });
        }

        if (nombreCompleto.split(/\s+/).length < 2) {
            return res.status(400).json({
                message: "Ingresa tu nombre y al menos un apellido."
            });
        }

        if (typeof password !== "string" || password.length < 6) {
            return res.status(400).json({
                message: "La contraseña debe tener mínimo 6 caracteres."
            });
        }

        if (
            !Number.isInteger(empresaId) ||
            !Number.isInteger(sedeId) ||
            empresaId <= 0 ||
            sedeId <= 0
        ) {
            return res.status(400).json({
                message: "La empresa o la sede seleccionada no es válida."
            });
        }

        // Asignar identificador del rol
        let idRol;

        if (rol === "Administrador") {
            idRol = 1;
        } else if (
            rol === "Operador" ||
            rol === "Conductor" ||
            rol === "Usuario"
        ) {
            idRol = 2;
        } else {
            return res.status(400).json({
                message: "El rol seleccionado no es válido."
            });
        }

        // Verificar empresa
        const empresas = router.db.get("empresa").value() || [];

        const empresa = empresas.find(
            e => Number(e.id_empresa) === empresaId
        );

        if (!empresa) {
            return res.status(400).json({
                message: "La empresa seleccionada no existe."
            });
        }

        // Verificar sede y su relación con la empresa
        const sedes = router.db.get("sede").value() || [];

        const sede = sedes.find(
            s =>
                Number(s.id_Sede) === sedeId &&
                Number(s.Id_empresa) === empresaId
        );

        if (!sede) {
            return res.status(400).json({
                message: "La sede no pertenece a la empresa seleccionada."
            });
        }

        // Verificar correo existente
        const usuarios = router.db.get("users").value() || [];

        const correoExiste = usuarios.some(
            usuario =>
                (usuario.correo_login || "").trim().toLowerCase() === correo
        );

        if (correoExiste) {
            return res.status(409).json({
                message: "Este correo ya está registrado."
            });
        }

        // Separar nombre y apellidos
        const partesNombre = nombreCompleto.split(/\s+/);
        const primerNombre = partesNombre.shift();
        const apellidos = partesNombre.join(" ");

        // Encriptar contraseña
        const passwordHash = await bcrypt.hash(password, 12);

        // Crear persona
        const idPersona = siguienteId("persona", "id_persona");

        const nuevaPersona = {
            id_persona: idPersona,
            num_docum: null,
            tipo_docum: null,
            nomb: primerNombre,
            apellidos: apellidos,
            fecha_nacimiento: null,
            correo: correo,
            telefono: null,
            direccion: null
        };

        router.db.get("persona")
            .push(nuevaPersona)
            .write();

        idPersonaCreada = idPersona;

        // Crear usuario
        const idUsuario = siguienteId("users", "id_usuario");

        const nuevoUsuario = {
            id_usuario: idUsuario,
            id_persona: idPersona,
            id_empresa: empresaId,
            id_sede: sedeId,
            id_rol: idRol,
            correo_login: correo,
            password_hash: passwordHash,
            ult_acceso: null,
            usu_estado: "activo",
            bloqueado_hasta: null
        };

        router.db.get("users")
            .push(nuevoUsuario)
            .write();

        idUsuarioCreado = idUsuario;

        // Crear conductor si el rol es Operador
        if (idRol === 2) {
            const idConductor = siguienteId("conductor", "id_conductor");

            router.db.get("conductor")
                .push({
                    id_conductor: idConductor,
                    id_persona: idPersona,
                    id_empresa: empresaId,
                    id_sede: sedeId,
                    estado: "activo"
                })
                .write();

            idConductorCreado = idConductor;
        }

        // Ocultar contraseña en la respuesta
        const usuarioSeguro = { ...nuevoUsuario };
        delete usuarioSeguro.password_hash;

        return res.status(201).json({
            message: "Cuenta creada correctamente.",
            user: usuarioSeguro
        });

    } catch (error) {
        console.error("Error al registrar usuario:", error);

        // Eliminar registros si ocurre un error
        if (idConductorCreado !== null) {
            router.db.get("conductor")
                .remove({ id_conductor: idConductorCreado })
                .write();
        }

        if (idUsuarioCreado !== null) {
            router.db.get("users")
                .remove({ id_usuario: idUsuarioCreado })
                .write();
        }

        if (idPersonaCreada !== null) {
            router.db.get("persona")
                .remove({ id_persona: idPersonaCreada })
                .write();
        }

        return res.status(500).json({
            message: "No fue posible completar el registro."
        });
    }
}

// INICIAR SESIÓN
async function iniciarSesion(req, res) {
    try {
        const { email, correo_login, password } = req.body || {};

        const correo = (email || correo_login || "")
            .trim()
            .toLowerCase();

        if (!correo || typeof password !== "string" || !password) {
            return res.status(400).json({
                message: "Ingresa correo y contraseña."
            });
        }

        const usuarios = router.db.get("users").value() || [];

        const usuario = usuarios.find(
            u => (u.correo_login || "").trim().toLowerCase() === correo
        );

        if (!usuario || !usuario.password_hash) {
            return res.status(401).json({
                message: "Correo o contraseña incorrectos."
            });
        }

        const contraseñaValida = await bcrypt.compare(
            password,
            usuario.password_hash
        );

        if (!contraseñaValida) {
            return res.status(401).json({
                message: "Correo o contraseña incorrectos."
            });
        }

        const usuarioSeguro = { ...usuario };
        delete usuarioSeguro.password_hash;

        router.db.get("sessions")
            .remove({ id_usuario: usuario.id_usuario })
            .write();

        const token = crypto.randomBytes(32).toString("hex");

        router.db.get("sessions").push({
            token,
            id_usuario: usuario.id_usuario,
            creado_en: new Date().toISOString()
        }).write();

        return res.status(200).json({
            message: "Inicio de sesión exitoso.",
            token,
            user: usuarioSeguro
        });

    } catch (error) {
        console.error("Error al iniciar sesión:", error);

        return res.status(500).json({
            message: "Error interno del servidor."
        });
    }
}

// CERRAR SESIÓN
function cerrarSesion(req, res) {
    try {
        const { token } = req.body || {};

        if (!token || typeof token !== "string") {
            return res.status(400).json({
                message: "No se recibió un token válido."
            });
        }

        const sesiones = router.db.get("sessions");
        const sesion = sesiones.find({ token }).value();

        if (!sesion) {
            return res.status(404).json({
                message: "La sesión no existe o ya fue cerrada."
            });
        }

        sesiones.remove({ token }).write();

        return res.status(200).json({
            message: "Sesión cerrada correctamente."
        });

    } catch (error) {
        console.error("Error al cerrar sesión:", error);

        return res.status(500).json({
            message: "Error interno del servidor."
        });
    }
}

// CONFIGURAR RUTAS
server.post("/register", registrarUsuario);
server.post("/api/register", registrarUsuario);

server.post("/login", iniciarSesion);
server.post("/api/login", iniciarSesion);

server.post("/logout", cerrarSesion);
server.post("/api/logout", cerrarSesion);

// PROTEGER DATOS PRIVADOS
server.use((req, res, next) => {
    if (/^\/(users|sessions)(\/|$)/i.test(req.path)) {
        return res.status(404).json({
            message: "Ruta no encontrada."
        });
    }

    next();
});

// ACTIVAR RUTAS DE LA BASE DE DATOS
server.use(router);

// INICIAR SERVIDOR
server.listen(3001, () => {
    console.log("Alcoblock API funcionando en http://localhost:3001");
});
