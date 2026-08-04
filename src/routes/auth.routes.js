const express = require("express");

const router=express.Router();

const authController=require("../controllers/auth.controller");

const verificarToken = require("../middlewares/auth.middleware");

const verificarRol = require("../middlewares/role.middleware");

router.post("/register",authController.register);
router.post("/login", authController.login);
router.get("/perfil", verificarToken, (req, res) => {

    res.json({
        mensaje: "Ruta protegida",
        usuario: req.usuario
    });

});
router.get(
    "/admin",
    verificarToken,
    verificarRol("ADMIN"),
    (req, res) => {

        res.json({
            mensaje: "Bienvenido administrador",
            usuario: req.usuario
        });

    }
);

module.exports=router;
