const jwt = require("jsonwebtoken");

function generateToken(user) {
    return jwt.sign(
        {
            id: user.id,
            correo: user.correo,
            rol: user.rol
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );
}

module.exports = generateToken;
