
const jsonServer = require("json-server");
const bcrypt = require("bcryptjs");
const path = require("path");

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));

server.use(jsonServer.defaults());
server.use(jsonServer.bodyParser);

// LOGIN
server.post("/login", async (req, res) => {
    try {
        const { email, correo_login, password } = req.body;

        const correo = (email || correo_login || "").trim().toLowerCase();

        if (!correo || !password) {
            return res.status(400).json({
                message: "Ingresa correo y contraseña."
            });
        }

        const usuarios = router.db.get("users").value();

        const usuario = usuarios.find(
            u => (u.correo_login || "").toLowerCase() === correo
        );

        if (!usuario) {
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

        // No enviar el hash al frontend
        const usuarioSeguro = { ...usuario };
        delete usuarioSeguro.password_hash;

        return res.status(200).json({
            message: "Inicio de sesión exitoso.",
            user: usuarioSeguro
        });

    } catch (error) {
        console.error("Error en el login:", error);

        return res.status(500).json({
            message: "Error interno del servidor."
        });
    }
});

// Rutas de la base de datos
server.use(router);

server.listen(3001, () => {
    console.log("ALCOBLOCK API funcionando en http://localhost:3001");
});
