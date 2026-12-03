
const jsonServer = require("json-server");
const bcrypt = require("bcryptjs");
const path = require("path");
const crypto = require("crypto");

// Crear servidor y base de datos
const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));

// Crear sesiones si no existen
router.db.defaults({ sessions: [] }).write();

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

        // Crear token de sesión
        const token = crypto.randomBytes(32).toString("hex");

        // Guardar nueva sesión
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
