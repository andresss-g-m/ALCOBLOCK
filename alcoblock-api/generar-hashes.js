
const fs = require("fs");
const bcrypt = require("bcryptjs");
const readline = require("readline");

const rutaDB = "./db.json";
const rutaBackup = "./db.backup.json";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Solicitar contraseñas
function preguntar(mensaje) {
    return new Promise((resolve) => {
        rl.question(mensaje, resolve);
    });
}

async function actualizarContraseñas() {
    try {

        // Leer la base de datos
        const db = JSON.parse(fs.readFileSync(rutaDB, "utf8"));

        // Solicitar contraseñas
        const passwordAdmin = await preguntar("Contraseña del administrador: ");
        const passwordUsuarios = await preguntar("Contraseña de los usuarios: ");

        // Crear respaldo de la base de datos
        fs.copyFileSync(rutaDB, rutaBackup);

        // Actualizar contraseñas
        for (const usuario of db.users) {

            let password;

            if (usuario.id_rol === 1) {
                password = passwordAdmin;
            } else {
                password = passwordUsuarios;
            }

            // Generar hash
            usuario.password_hash = await bcrypt.hash(password, 12);
        }

        // Guardar cambios en db.json
        fs.writeFileSync(
            rutaDB,
            JSON.stringify(db, null, 2),
            "utf8"
        );

        console.log("\nContraseñas actualizadas correctamente.");
        console.log("Base de datos: db.json");
        console.log("Respaldo creado: db.backup.json");

    } catch (error) {
        console.error("\nError al actualizar:", error.message);
    } finally {
        rl.close();
    }
}

actualizarContraseñas();
