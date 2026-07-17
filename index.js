require('dotenv').config();

const express = require("express");
const cors = require('cors')

const serviciosRoutes = require('./src/routes/service_routes');
const notificacionesRoutes = require('./src/routes/notification_routes');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// ruta de salud, para verificar si el servidor esa vivo
app.get('/',(req,res)=>{
    res.json({mensaje: 'API de Barberia corriendo correctamente'});
});

app.use('/servicios', serviciosRoutes);
app.use('/notificaciones', notificacionesRoutes);


// 404 para rutas no definidas
app.use ((req, res)=> {
    res.status(404).json({mensaje: 'Ruta no encontrada'})
})
// manejador global de errores (incluye JSON invalido de express.json())
app.use((err,req,res,next)=>{
    console.error(err);
    res.status(500).json({mensaje: 'Error interno del servidor'})    
})
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
