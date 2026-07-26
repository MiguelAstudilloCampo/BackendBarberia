const express = require('express');
const router = express.Router();

const {
    getVisitas,
    createVisitas,
    deleteVisita
} = require('../controllers/visitaClientes_controler');

router.get('/', getVisitas);
router.post('/', createVisitas)
router.delete("/:id_usuario/:id_barberia",deleteVisita
);


module.exports = router;