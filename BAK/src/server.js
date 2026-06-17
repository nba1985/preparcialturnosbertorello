const express = require("express");
const cors = require("cors");
require("dotenv").config({ path: __dirname + "/.env" });

const turnosRoutes = require("./routes/turnosRoutes");
const { probarConexion } = require("./controllers/turnosController");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.send("API Peluquería funcionando");
});

// Ruta para probar la conexión a la base de datos
app.get("/api/test-db", probarConexion);

// Rutas de turnos
app.use("/api/turnos", turnosRoutes);

// Puerto del servidor
const PORT = process.env.PORT || 3000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});