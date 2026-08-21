// middlewares/logger.js

const fs = require("fs");
const path = require("path");

const LOG_PATH = path.join(__dirname, "..", "logs", "log.txt");

function logger(req, res, next) {
  const now = new Date();
  const fecha = now.toLocaleDateString("es-CL");
  const hora = now.toLocaleTimeString("es-CL");
  const linea = `[${fecha} ${hora}] ${req.method} ${req.originalUrl}\n`;


  fs.appendFile(LOG_PATH, linea, (err) => {
    if (err) {
      console.error("Error al escribir en el log:", err.message);
    }
  });

  next(); 
}

module.exports = logger;
