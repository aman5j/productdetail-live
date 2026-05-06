// var mysql = require("mysql");
// var pool = mysql.createPool({
//     user:'root',
//     password:'1234',
//     host:'127.0.0.1',
//     port:3306,
//     database:'productdetail',
//     multipleStatements:true,
//     connectionLimit:100
// })

// module.exports = pool;


// var mysql = require("mysql2"); // Updated to mysql2

// var pool = mysql.createPool({
//     user: 'avnadmin',
//     password: 'AVNS_ehR7eIbmq2nyNrR5SqS',
//     host: 'mysql-3e0eca9d-amanprajapati190-965e.i.aivencloud.com',
//     port: 28893,
//     database: 'productdetail',
//     multipleStatements: true,
//     connectionLimit: 100,
//     ssl: {
//         // This is the "magic" for Aiven with mysql2
//         rejectUnauthorized: false 
//     }
// });

// // Using promise wrapper (optional but better for modern MERN)
// module.exports = pool;

require('dotenv').config(); // Loads the variables from .env
var mysql = require("mysql2");

var pool = mysql.createPool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT, //parseInt(process.env.DB_PORT)
    database: process.env.DB_NAME,
    multipleStatements: true,
    connectionLimit: 100,
    ssl: {
        rejectUnauthorized: false 
    }
});

module.exports = pool;


// var mysql = require("mysql2");

// var pool = mysql.createPool({
//     user: 'avnadmin',
//     password: 'AVNS_ehR7eIbmq2nyNrR5SqS',
//     host: 'mysql-3e0eca9d-amanprajapati190-965e.i.aivencloud.com',
//     port: 28893,
//     database: 'electronicsdb',
//     multipleStatements: true,
//     connectionLimit: 100,
//     ssl: {
//         // Aiven requires SSL. rejectUnauthorized: false is the easiest way to bypass 
//         // local CA certificate issues.
//         rejectUnauthorized: false 
//     }
// });

// // Add this to check if the connection is successful
// pool.getConnection((err, connection) => {
//     if (err) {
//         console.error("❌ Aiven Database Connection Failed:", err.message);
//     } else {
//         console.log("✅ Connected to Aiven MySQL (electronicsdb)");
//         connection.release();
//     }
// });

// module.exports = pool.promise(); // Adding .promise() allows you to use async/await