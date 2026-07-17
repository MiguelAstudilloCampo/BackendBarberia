const pool = require('../../config/db');
// ⬇️ agrega esto arriba del todo, junto a los imports, para reutilizarlo en ambas funciones
const TIPOS_VALIDOS = ['RESERVA', 'RECORDATORIO', 'CANCELACION', 'PROMOCION'];

// obtener todas

const getNotificaciones = async(req, res) =>{
try {
    const [rows]= await pool.query(
        'SELECT * FROM notificaciones'
    ) 
    res.json(rows)
} catch (error) {
    res.status(500).json({mensaje: 'Error al obtener las notificaciones'})
}
}

// obtener 1 notificacion
const getNotificacionId = async (req,res)=> {
    try {
        const {id} = req.params
        const [rows] = await pool.query(
            'SELECT * FROM notificaciones WHERE id_notificacion=?',
            [id]
        )
        if (rows.length === 0){
            return res.status(404).json({
                mensaje: ' Notificacion no encontrada'
            })
        }
        res.json(rows[0])
        
    } catch (error) {
        res.status(500).json({mensaje: 'Error al obtener la notificaion.'})
        
    }
}
// crear Noti
const createNotificacion = async (req, res) => {
    try {
        const {
            id_usuario,
            titulo,
            mensaje,
            tipo,
            leida
        } = req.body
        if (!id_usuario || !titulo || !mensaje){
            return res.status(400).json({mensaje: 'id_usuario, titulo y mensaje son requeridos'})
        }
        // AQUÍ va la validación del enum, justo después de la validación de requeridos
        if (tipo && !TIPOS_VALIDOS.includes(tipo)) {
            return res.status(400).json({
                mensaje: `tipo debe ser uno de: ${TIPOS_VALIDOS.join(', ')}`
            })
        }

        const [result] = await pool.query(
            `INSERT INTO notificaciones
            (id_usuario,titulo,mensaje,tipo,leida)
            VALUES (?,?,?,?,?)`,
            [
                id_usuario,
                titulo,
                mensaje,
                tipo ?? null,
                leida ?? false
            ]
        )
        res.status(201).json({
            mensaje: 'Notificaion creada',
            id: result.insertId
        })
        
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear la notificacion' })
        
    }
}

// actualizar
const updateNotificacion = async (req, res) => {
    try {
        const { id } = req.params
        const { id_usuario, titulo, mensaje, tipo, leida } = req.body

        if (!id_usuario || !titulo || !mensaje) {
            return res.status(400).json({
                mensaje: 'id_usuario, titulo y mensaje son requeridos'
            })
        }
        // ⬇️ misma validación aquí también
        if (tipo && !TIPOS_VALIDOS.includes(tipo)) {
            return res.status(400).json({
                mensaje: `tipo debe ser uno de: ${TIPOS_VALIDOS.join(', ')}`
            })
        }

        const [result] = await pool.query(
            `UPDATE notificaciones
            SET id_usuario=?, titulo=?, mensaje=?, tipo=?, leida=?
            WHERE id_notificacion=?`,
            [id_usuario, titulo, mensaje, tipo ?? null, leida ?? false, id]
        )
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Notificacion no encontrada' })
        }

        res.json({
            mensaje: 'Notificacion actualizada'
        })
    } catch (error) {
        res.status(500).json({mensaje: 'Error al actualizar la notificacion'})        
    }
}

// eliminar
const deleteNotificacion = async (req, res)=>{
    try {
        const {id} = req.params
        await pool.query(
            'DELETE FROM notificaciones WHERE id_notificacion=?',[id]
        )
        if (result.affectedRows === 0){
            return res.status(400).json({mensaje: 'Notificacion no encontrada'})
        }
        res.json({mensaje: 'Notificacion eliminada'})
        
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar la notificacion' })
        
    }
}
module.exports={
    getNotificaciones,
    getNotificacionId,
    createNotificacion,
    updateNotificacion,
    deleteNotificacion
}