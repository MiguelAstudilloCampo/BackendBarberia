const express = require('express')
const router = express.Router()

const {
    getNotificaciones,
    getNotificacionId,
    createNotificacion,
    updateNotificacion,
    deleteNotificacion
} = require('../controllers/notification_controller');

// valida que :id sea numérico antes de tocar la BD
const validarId =( req, res, next)=>{
    if (isNaN(Number(req.params.id))){
        return res.status(400).json({mensaje: 'El id debe ser numerico'})
    }
    next()
    }

router.get('/', getNotificaciones);
router.get('/:id', getNotificacionId);
router.post('/', createNotificacion);
router.put('/:id', updateNotificacion);
router.delete('/:id', deleteNotificacion);

module.exports = router;