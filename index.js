// index.js

const express = require("express");
const path = require("path");
require("dotenv").config(); 

const logger = require("./middlewares/logger");
const mainRoutes = require("./routes/mainRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware global
app.use(logger);

// Middleware 
app.use(express.static(path.join(__dirname, "public")));

// Middlewares de parseo: permiten leer JSON y datos de formularios en el body de las peticiones
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas principales de la aplicación
app.use("/", mainRoutes);

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
