require('dotenv').config();
const mysql = require('mysql2/promise');


const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3307,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,  
    database: process.env.DB_NAME });

pool.getConnection()
    .then(connection => {
        console.log('Conexión a la base de datos establecida');
        connection.release();
    })
    .catch(error => {
        console.error('Error al conectar a la base de datos:', error.message);
    });
module.exports = pool;