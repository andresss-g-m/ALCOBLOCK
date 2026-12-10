
const jsonServer = require("json-server");
const bcrypt = require("bcryptjs");
const path = require("path");
const crypto = require("crypto");

// Crear servidor y base de datos
const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));

// Crear sesiones si no existen
router.db.defaults({ sessions: [] }).write();

// Obtener el siguiente ID disponible
function siguienteId(tabla, campoId) {
    const registros = router.db.get(tabla).value() || [];

    const mayorId = registros.reduce((mayor, registro) => {
        return Math.max(mayor, Number(registro[campoId]) || 0);
    }, 0);

    return mayorId + 1;
}
// Configurar servidor
server.use(jsonServer.defaults());
server.use(jsonServer.bodyParser);

// Iniciar sesión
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

        // Buscar usuario
        const usuarios = router.db.get("users").value() || [];

        const usuario = usuarios.find(
            u => (u.correo_login || "").trim().toLowerCase() === correo
        );

        if (!usuario || !usuario.password_hash) {
            return res.status(401).json({
                message: "Correo o contraseña incorrectos."
            });
        }

        // Verificar contraseña
        const contraseñaValida = await bcrypt.compare(
            password,
            usuario.password_hash
        );

        if (!contraseñaValida) {
            return res.status(401).json({
                message: "Correo o contraseña incorrectos."
            });
        }

        // Proteger información del usuario
        const usuarioSeguro = { ...usuario };
        delete usuarioSeguro.password_hash;

        // Eliminar sesiones anteriores del usuario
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

        const correo = (email || "").trim().toLowerCase();
        const nombreCompleto = (nombre || "").trim();

        const empresaId = Number(id_empresa);
        const sedeId = Number(id_sede);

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

        // Verificar que exista la empresa
        const empresa = router.db.get("empresa")
            .find({ id_empresa: empresaId })
            .value();

        if (!empresa) {
            return res.status(400).json({
                message: "La empresa seleccionada no existe."
            });
        }

        // Verificar que la sede pertenezca a esa empresa
        const sede = (router.db.get("sede").value() || []).find(
            s =>
                Number(s.id_Sede) === sedeId &&
                Number(s.Id_empresa) === empresaId
        );

        if (!sede) {
            return res.status(400).json({
                message: "La sede no pertenece a la empresa seleccionada."
            });
        }

        // Verificar que el correo no esté registrado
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

        // Proteger contraseña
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

        router.db.get("persona").push(nuevaPersona).write();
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

        router.db.get("users").push(nuevoUsuario).write();
        idUsuarioCreado = idUsuario;

        // Crear conductor cuando el rol sea de operador
        if (idRol === 2) {
            const idConductor = siguienteId("conductor", "id_conductor");

            router.db.get("conductor").push({
                id_conductor: idConductor,
                id_persona: idPersona,
                id_empresa: empresaId,
                id_sede: sedeId,
                estado: "activo"
            }).write();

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

        // Revertir registros si ocurre un error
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

// Cerrar sesión
function cerrarSesion(req, res) {
    try {
        const { token } = req.body || {};

        if (!token || typeof token !== "string") {
            return res.status(400).json({
                message: "No se recibió un token válido."
            });
        }

        // Eliminar sesión correspondiente al token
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

// Configurar rutas de autenticación
server.post("/login", iniciarSesion);
server.post("/api/login", iniciarSesion);

server.post("/register", registrarUsuario);
server.post("/api/register", registrarUsuario);

server.post("/logout", cerrarSesion);
server.post("/api/logout", cerrarSesion);

// Proteger datos privados
server.use((req, res, next) => {
    if (/^\/(users|sessions)(\/|$)/i.test(req.path)) {
        return res.status(404).json({
            message: "Ruta no encontrada."
        });
    }

    next();
});

// Activar rutas de la base de datos
server.use(router);

// Iniciar servidor
server.listen(3001, () => {
    console.log("Alcoblock API funcionando en http://localhost:3001");
});
