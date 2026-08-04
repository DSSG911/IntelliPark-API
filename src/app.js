const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        proyecto: "IntelliPark API",
        version: "1.0.0",
        autor: "David Santiago",
        estado: "Funcionando correctamente 🚗"
    });
});
const authRoutes = require("./routes/auth.routes");

app.use("/api/auth",authRoutes);

const parqueaderoRoutes = require("./routes/parqueadero.routes");

app.use("/api/parqueaderos", parqueaderoRoutes);

const vehiculoRoutes = require("./routes/vehiculo.routes");

app.use("/api/vehiculos", vehiculoRoutes);

const estacionamientoRoutes = require("./routes/estacionamiento.routes");
app.use("/api/estacionamientos", estacionamientoRoutes);

const reservaRoutes = require("./routes/reserva.routes");
app.use("/api/reservas", reservaRoutes);

const pagoRoutes = require("./routes/pago.routes");
app.use("/api/pagos", pagoRoutes);

module.exports = app;