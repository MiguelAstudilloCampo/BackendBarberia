const express = require("express");
const router = express.Router();

 const {
    getServicios,
    getServicioId,
    createServicio,
    updateServicio,
    deleteServicio

 }= require('../controllers/service_controller')
 // valida que :id sea numérico antes de tocar la BD
const validarId = (req, res, next) => {
    if (isNaN(Number(req.params.id))) {
        return res.status(400).json({ mensaje: 'El id debe ser numérico' })
    }
    next()
}


router.get('/', getServicios);
router.get('/:id', getServicioId);
router.post('/', createServicio);
router.put('/:id', updateServicio);
router.delete('/:id', deleteServicio);

module.exports = router

