const express = require('express');
const router = express.Router();

const {
    getUsuarios,
    getUsuariosById,
    createUsuario,
    updateUsuario,
    cambiarPassword,
    cambiarRol,
    cambiarEstado   
    
} = require('../controllers/clientes_controller');


const verifyToken = require('../middleware/verefyToken');


router.get('/', getUsuarios);
router.get("/:id", getUsuariosById);
router.post('/', createUsuario);
router.put('/:id',verifyToken, updateUsuario);
router.patch('/:id/password',verifyToken, cambiarPassword);
router.patch('/:id/rol',verifyToken, cambiarRol);
router.patch('/:id/estado',verifyToken, cambiarEstado);



module.exports = router;