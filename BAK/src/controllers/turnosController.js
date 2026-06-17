const { getConnection, sql } = require("../config/db");

// Probar conexión
const probarConexion = async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query("SELECT GETDATE() AS fecha");
    res.json({
      mensaje: "Conexión exitosa a SQL Server",
      fecha: result.recordset[0].fecha
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al conectar con SQL Server",
      error: error.message
    });
  }
};

// GET /api/turnos
const listarTurnos = async (req, res) => {
  try {
    const pool = await getConnection();

    const result = await pool.request().query(`
      SELECT Id, Cliente, Servicio, Fecha, Hora, Confirmado
      FROM Turnos
      ORDER BY Fecha, Hora
    `);

    res.json(result.recordset);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener los turnos",
      error: error.message
    });
  }
};

// POST /api/turnos
const registrarTurno = async (req, res) => {
  try {
    const { Cliente, Servicio, Fecha, Hora, Confirmado } = req.body;

    if (!Cliente || !Servicio || !Fecha || !Hora) {
      return res.status(400).json({
        mensaje: "Faltan datos obligatorios"
      });
    }

    const pool = await getConnection();

    await pool.request()
      .input("Cliente", sql.NVarChar(100), Cliente)
      .input("Servicio", sql.NVarChar(100), Servicio)
      .input("Fecha", sql.Date, Fecha)
      .input("Hora", sql.NVarChar(20), Hora)
      .input("Confirmado", sql.Bit, Confirmado ? 1 : 0)
      .query(`
        INSERT INTO Turnos (Cliente, Servicio, Fecha, Hora, Confirmado)
        VALUES (@Cliente, @Servicio, @Fecha, @Hora, @Confirmado)
      `);

    res.status(201).json({
      mensaje: "Turno registrado correctamente"
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al registrar el turno",
      error: error.message
    });
  }
};

module.exports = {
  probarConexion,
  listarTurnos,
  registrarTurno
};