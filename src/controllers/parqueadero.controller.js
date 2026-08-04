const parqueaderoService = require("../services/parqueadero.service");

async function crearParqueadero(req, res) {
    try {

        const parqueadero = await parqueaderoService.crearParqueadero(req.body);

        res.status(201).json({
            mensaje: "Parqueadero creado correctamente",
            parqueadero
        });

    } catch (error) {

        res.status(400).json({
            error: error.message
        });

    }
}

async function obtenerParqueaderos(req, res) {
    try {
        const parqueaderos = await parqueaderoService.obtenerParqueaderos();

        res.json(parqueaderos);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
}

async function obtenerParqueaderoPorId(req, res) {
    try {
        const parqueadero = await parqueaderoService.obtenerParqueaderoPorId(req.params.id);

        if (!parqueadero) {
            return res.status(404).json({
                error: "Parqueadero no encontrado"
            });
        }

        res.json(parqueadero);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
}

async function actualizarParqueadero(req, res) {
    try {
        const parqueadero = await parqueaderoService.actualizarParqueadero(
            req.params.id,
            req.body
        );

        res.json({
            mensaje: "Parqueadero actualizado correctamente",
            parqueadero
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
}

async function eliminarParqueadero(req, res) {
    try {
        await parqueaderoService.eliminarParqueadero(req.params.id);

        res.json({
            mensaje: "Parqueadero eliminado correctamente"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
}
module.exports = {
    crearParqueadero,
    obtenerParqueaderos,
    obtenerParqueaderoPorId,
    actualizarParqueadero,
    eliminarParqueadero
};