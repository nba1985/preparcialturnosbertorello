const express = require("express");
const router = express.Router();

const {
  listarTurnos,
  registrarTurno
} = require("../controllers/turnosController");

// GET /api/turnos
router.get("/", listarTurnos);

// POST /api/turnos
router.post("/", registrarTurno);

module.exports = router;