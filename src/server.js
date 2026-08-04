const app = require("./app");

const PORT = 3000;

app.listen(PORT, () => {
    console.log("==================================");
    console.log("🚗 IntelliPark API");
    console.log("==================================");
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});