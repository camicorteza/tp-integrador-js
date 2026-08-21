# TP Integrador JS - Camila Corteza

Aplicación web backend construida con **Node.js** y **Express**, desarrollada como parte del programa Full Stack JavaScript (Beca SENCE - Talento Digital).

Este repositorio corresponde a la **Parte 1 (Módulo 6)** del proyecto: estructura inicial del servidor, rutas, contenido estático y persistencia básica en archivos planos. En las próximas entregas se sumará conexión a base de datos con ORM (Módulo 7) y una API RESTful protegida con JWT (Módulo 8).

## Requisitos del sistema

- Node.js v18 o superior
- npm (incluido con Node.js)

## Instalación

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/camicorteza/tp-integrador-js.git
   cd tp-integrador-js
   ```
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Crear el archivo de variables de entorno a partir del ejemplo:
   ```bash
   cp .env.example .env
   ```

## Ejecución

- Modo desarrollo (con recarga automática vía nodemon):
  ```bash
  npm run dev
  ```
- Modo producción:
  ```bash
  npm start
  ```

El servidor quedará disponible en `http://localhost:3000` (o en el puerto definido en `.env`).

## Rutas disponibles

| Método | Ruta      | Descripción                          | Formato |
|--------|-----------|---------------------------------------|---------|
| GET    | `/`       | Página de bienvenida                  | HTML    |
| GET    | `/status` | Estado del servidor (uptime, fecha)   | JSON    |
| GET    | `/style.css` | Archivo estático de ejemplo        | CSS     |

## Estructura del proyecto

```
tp-integrador-js/
├── index.js              # Archivo principal del servidor
├── routes/                # Definición de endpoints
│   └── mainRoutes.js
├── controllers/           # Lógica de negocio de cada ruta
│   └── mainController.js
├── middlewares/           # Middlewares personalizados
│   └── logger.js           # Registra cada visita en logs/log.txt
├── public/                 # Contenido estático servido por express.static()
│   └── style.css
├── logs/                   # Persistencia en archivo plano
│   └── log.txt
├── .env.example
├── .gitignore
└── package.json
```

## Decisiones técnicas y justificación

- **Nombre del archivo principal (`index.js`)**: se optó por `index.js` en vez de `app.js` porque es el nombre que Node.js reconoce por convención como punto de entrada de un paquete, y porque a futuro se planea exportar la instancia de `app` de forma independiente del arranque del servidor.
- **Scripts (`npm start` / `npm run dev`)**: se mantuvieron los nombres estándar de la comunidad Node.js (`start` y `dev`) para que cualquier persona que revise el repositorio sepa qué hacen sin necesidad de leer documentación adicional.
- **Estructura de carpetas**: se dividió en `routes`, `controllers`, `middlewares`, `public` y `logs` siguiendo el patrón de arquitectura modular (separar definición de endpoints, lógica de negocio y utilidades transversales), pensando en que `services/` se sumará en el Módulo 7 cuando se incorpore el ORM.
- **Persistencia en archivo plano**: se eligió registrar **todas las visitas al servidor** (no solo errores) mediante un middleware global, ya que permite evidenciar tráfico real sobre cualquier ruta sin tener que instrumentar cada endpoint por separado.
- **`/public` vs motor de plantillas**: para esta primera etapa se sirve contenido estático simple (`style.css`) mediante `express.static()`. No se incorporó un motor de plantillas (como EJS) todavía, ya que el contenido dinámico se resolverá en el controlador directamente hasta que se integre la base de datos en el Módulo 7.

## Reflexión técnica

Esta primera etapa buscó dejar una base sólida y modular que sea fácil de extender: separar rutas, controladores y middlewares desde el día uno evita tener que refactorizar cuando se sumen nuevas entidades y la conexión a base de datos en las próximas partes del proyecto. El middleware de logging también sienta un precedente útil para más adelante, cuando se necesite auditar accesos a rutas protegidas con JWT.

## Próximos pasos (Módulos 7 y 8)

- Conexión a base de datos (PostgreSQL o MongoDB) con Sequelize/Mongoose.
- Modelado de entidades con relaciones 1:1, 1:N y N:M.
- CRUD completo sobre al menos dos entidades.
- API RESTful con autenticación JWT y subida de archivos.

## Autora

Camila Corteza — [LinkedIn](https://linkedin.com/in/camicorteza) · [GitHub](https://github.com/camicorteza)

## Estado del proyecto Parte 1 (Módulo 6)
 completada y subida a GitHub. Guarda el archivo.
