const pool = require('../../config/db');

// obtener los datos 
const getServicios = async (req, res) =>{
    try {
        const [rows] = await pool.query('SELECT * FROM servicios')
        res.json(rows)
        
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los servicios' })

        
    }
}
// obtener un servicio
const getServicioId = async (req,res) =>{
    try {
        const {id}= req.params
        const [rows] = await pool.query(
            'SELECT * FROM servicios WHERE id_servicio = ?', [id]
        )
        if(rows.length === 0){
            return res.status(404).json({
                mensaje: 'Servicio no encontrado'
            })
        }
        res.json(rows[0])
        
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el servicio' })
    }
}

// crear Servicio
const createServicio = async (req, res) =>{
    try {
        const {
            id_barberia,
            nombre,
            descripcion,
            duracion_minutos,
            precio,
            estado
        }= req.body

        if (!id_barberia || !nombre || !precio === undefined || duracion_minutos === undefined){
            return res.status(400).json({mensaje: 'id_barberia, nombre, duracion_minutos y precio son requeridos'})
        }
        if(Number(precio)< 0 || Number(duracion_minutos <= 0)){
            return res.status(400).json({
                mensaje: 'precio y duracion_minutos deben ser valores positivos'
            })
        }
        const [result] = await pool.query(
            `INSERT INTO servicios
            (id_barberia,nombre,descripcion,duracion_minutos,precio,estado)
            VALUES (?,?,?,?,?,?)`,
            [
                id_barberia,
                nombre,
                descripcion ?? null,
                duracion_minutos,
                precio,
                estado ?? 1
            ]
        );
        res.status(201).json({
            mensaje: 'Servicio creado',
            id: result.insertId
        })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear el servicio' })
        
    }
}
// Actuzalizar servicio
const updateServicio = async (req, res)=>{
    try {
        const {id}= req.params;
        const{
            id_barberia,
            nombre,
            descripcion,
            duracion_minutos,
            precio,
            estado,
        } = req.body
        if (!id_barberia || !nombre || precio === undefined || duracion_minutos === undefined) {
            return res.status(400).json({
                mensaje: 'id_barberia, nombre, duracion_minutos y precio son requeridos'
            })
        }
        const [result]=await pool.query(
            `UPDATE servicios
            SET
            id_barberia=?,
            nombre=?,
            descripcion=?,
            duracion_minutos=?,
            precio=?,
            estado=?
            WHERE id_servicio=?`,
            [
                id_barberia,
                nombre,
                descripcion ?? null,
                duracion_minutos,
                precio,
                estado ?? 'activo',
                id
            ]
        )
        res.json({
            mensaje: 'Servicio actualizado'
        })
        
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el servicio' })
        
    }
}

// Eliminar el servicio
const deleteServicio = async (req, res)=> {
    try {
        const {id} = req.params
        await pool.query(
            `DELETE FROM servicios WHERE id_servicio=?`,[id])
             if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Servicio no encontrado' })
        }
            res.json({
                mensaje: 'Servicio eliminado correctamente'
            })
        
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensaje: 'No se puede eliminar: el servicio tiene reservas asociadas'
            })
        }
        console.error(error)
        res.status(500).json({ mensaje: 'Error al eliminar el servicio' })
    }
}
module.exports={
    getServicios,
    getServicioId,
    createServicio,
    updateServicio,
    deleteServicio
}