
const pool = require('../../config/db.js');

const getVisitas = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM visitas_clientes');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const createVisitas = async (req, res) => {
    try {
        const {
            id_usuario,
            id_barberia
        } = req.body;

        // Buscar si ya existe la combinación usuario + barbería
        const [visita] = await pool.query(
            `SELECT * FROM visitas_clientes
             WHERE id_usuario = ? AND id_barberia = ?`,
            [id_usuario, id_barberia]
        );

        if (visita.length > 0) {

            // Si existe, aumentar la cantidad de visitas
            await pool.query(
                `UPDATE visitas_clientes
                 SET cantidad_visitas = cantidad_visitas + 1,
                     ultima_visita = NOW()
                 WHERE id_usuario = ? AND id_barberia = ?`,
                [id_usuario, id_barberia]
            );

            res.status(200).json({
                message: "Visita actualizada correctamente"
            });

        } else {

            // Si no existe, crear el registro
            const [result] = await pool.query(
                `INSERT INTO visitas_clientes
                (id_usuario, id_barberia, cantidad_visitas, ultima_visita)
                VALUES (?, ?, 1, NOW())`,
                [id_usuario, id_barberia]
            );

            res.status(201).json({
                message: "Primera visita registrada",
                id: result.insertId
            });
        }

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const deleteVisita = async (req, res) => {
    try {
        const { id_usuario, id_barberia } = req.params;

        const [result] = await pool.query(
            `DELETE FROM visitas_clientes
             WHERE id_usuario = ? AND id_barberia = ?`,
            [id_usuario, id_barberia]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "No se encontró el usuario en esta barbería"
            });
        }

        res.json({
            message: "Usuario eliminado de la barbería correctamente"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    getVisitas,
    createVisitas,
    deleteVisita
};
