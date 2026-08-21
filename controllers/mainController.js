// controllers/mainController.js

// GET 
function home(req, res) {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <title>TP Integrador JS</title>
      </head>
      <body>
        <h1>Servidor Express funcionando </h1>
        <p>Bienvenida a la Parte 1 del TP Integrador - Módulo 6.</p>
        <p><a href="/status">Ver estado del servidor (JSON)</a></p>
      </body>
    </html>
  `);
}

function status(req, res) {
  res.status(200).json({
    status: "ok",
    message: "Servidor operativo",
    data: {
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
  });
}

module.exports = { home, status };
