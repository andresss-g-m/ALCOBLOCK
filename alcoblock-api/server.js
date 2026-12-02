const jsonServer = require("json-server");
const bcrypt = require("bcryptjs");
const path = require("path");
const crypto = require("crypto");

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));

// Crear la propiedad sessions si todavía no existe en db.json
router.db.defaults({ sessions: [] }).write();

server.use(jsonServer.defaults());
server.use(jsonServer.bodyParser);

// INICIAR SESIÓN
server.post("/login", async (req, res) => {
    try {
        const { email, correo_login, password } = req.body || {};

        const correo = (email || correo_login || "")
            .trim()
            .toLowerCase();

        if (!correo || !password) {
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

        // No enviar el hash de la contraseña al frontend
        const usuarioSeguro = { ...usuario };
        delete usuarioSeguro.password_hash;

        // Generar un token aleatorio
        const token = crypto.randomBytes(32).toString("hex");

        // Guardar la sesión en db.json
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
        console.error("Error en el login:", error);

        return res.status(500).json({
            message: "Error interno del servidor."
        });
    }
});

// CERRAR SESIÓN
server.post("/logout", (req, res) => {
    try {
        const { token } = req.body || {};

        if (!token) {
            return res.status(400).json({
                message: "No se recibió el token."
            });
        }

        const sesiones = router.db.get("sessions");
        const sesion = sesiones.find({ token }).value();

        if (sesion) {
            sesiones.remove({ token }).write();
        }

        return res.status(200).json({
            message: "Sesión cerrada."
        });

    } catch (error) {
        console.error("Error al cerrar sesión:", error);

        return res.status(500).json({
            message: "Error interno del servidor."
        });
    }
});

// Rutas de JSON Server
server.use(router);

server.listen(3001, () => {
    console.log("ALCOBLOCK API funcionando en http://localhost:3001");
});