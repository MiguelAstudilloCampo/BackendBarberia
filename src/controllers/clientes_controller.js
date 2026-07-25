const pool = require('../../config/db.js');
const bcrypt = require('bcrypt');

const getUsuarios = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM usuarios');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getUsuariosById = async (req, res) => {
    try {
        const { id } = req.params;

        const [rows] = await pool.query(
            'SELECT * FROM usuarios WHERE id_usuario = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: 'Usuario no encontrado'
            });
        }

        res.json(rows[0]);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const createUsuario = async (req, res) => {
    try {

        let {
            nombre,
            apellido,
            email,
            telefono,
            password,
            rol = 'USUARIO',
            estado = 'activo'
        } = req.body;

        if (!nombre || !apellido || !email || !telefono || !password) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            });
        }

        const rolesValidos = ['ADMIN', 'BARBERO', 'USUARIO'];

        if (!rolesValidos.includes(rol)) {
            return res.status(400).json({
                message: "Rol inválido"
            });
        }

        const estadosValidos = ['activo', 'inactivo'];

        if (!estadosValidos.includes(estado)) {
            return res.status(400).json({
                message: "Estado inválido"
            });
        }

        const [existe] = await pool.query(
            "SELECT id_usuario FROM usuarios WHERE email = ?",
            [email]
        );

        if (existe.length > 0) {
            return res.status(400).json({
                message: "El correo ya está registrado"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const [result] = await pool.query(
            `INSERT INTO usuarios
            (nombre, apellido, email, telefono, password, rol, estado)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                nombre,
                apellido,
                email,
                telefono,
                hashedPassword,
                rol,
                estado
            ]
        );

        res.status(201).json({
            message: "Usuario creado",
            id: result.insertId
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const updateUsuario = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            nombre,
            apellido,
            email,
            telefono,
            rol,
            estado
        } = req.body;

        const rolesValidos = ['ADMIN', 'BARBERO', 'USUARIO'];

        if (!rolesValidos.includes(rol)) {
            return res.status(400).json({
                message: "Rol inválido"
            });
        }

        const estadosValidos = ['activo', 'inactivo'];

        if (!estadosValidos.includes(estado)) {
            return res.status(400).json({
                message: "Estado inválido"
            });
        }

        await pool.query(
            `UPDATE usuarios
            SET
                nombre = ?,
                apellido = ?,
                email = ?,
                telefono = ?,
                rol = ?,
                estado = ?
            WHERE id_usuario = ?`,
            [
                nombre,
                apellido,
                email,
                telefono,
                rol,
                estado,
                id
            ]
        );

        res.json({
            message: "Usuario actualizado"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

const cambiarPassword = async (req, res) => {
    try {
        const { id } = req.params;
        const { password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        await pool.query(
            `UPDATE usuarios
             SET password = ?
             WHERE id_usuario = ?`,
            [hashedPassword, id]
        );

        res.json({
            message: 'Contraseña actualizada'
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const cambiarRol = async (req, res) => {

    try {

        const { id } = req.params;
        const { rol } = req.body;

        const rolesValidos = ['ADMIN', 'BARBERO', 'USUARIO'];

        if (!rolesValidos.includes(rol)) {
            return res.status(400).json({
                message: "Rol inválido"
            });
        }

        await pool.query(
            `UPDATE usuarios
            SET rol = ?
            WHERE id_usuario = ?`,
            [rol, id]
        );

        res.json({
            message: "Rol actualizado"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

const cambiarEstado = async (req, res) => {

    try {

        const { id } = req.params;
        const { estado } = req.body;

        const estadosValidos = ['activo', 'inactivo'];

        if (!estadosValidos.includes(estado)) {
            return res.status(400).json({
                message: "Estado inválido"
            });
        }

        await pool.query(
            `UPDATE usuarios
            SET estado = ?
            WHERE id_usuario = ?`,
            [estado, id]
        );

        res.json({
            message: `Usuario ${estado}`
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

module.exports = {
    getUsuarios,
    getUsuariosById,
    createUsuario,
    updateUsuario,
    cambiarPassword,
    cambiarRol,
    cambiarEstado
};
