require('dotenv').config();
const mysql = require('mysql2/promise');
// valida si las variables de entorno existen 
//el pool se crea sin validar que las variables de entorno existan. Si .env no carga bien 
// (ruta incorrecta, variable mal escrita, etc.), el pool se construye con undefined en algún campo y 
// el error solo aparece cuando llega la primera query — lo cual hace más difícil diagnosticar el problema real.
const requiredEnvVars = ['DB_HOST', 'DB_USER', 'DB_NAME', 'DB_PORT'];
const missing = requiredEnvVars.filter(key => !process.env[key]);

if(missing.length > 0){
    throw new Error(`Faltan variables de entorno: ${missing.join(', ')}`);
}

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool;