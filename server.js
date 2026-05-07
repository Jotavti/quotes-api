require("dotenv").config();
const app = require("./app");

const PORT = 3000;

app.listen(PORT,() => {
    console.log(`servidor corre en http://localhost:${PORT}`);
});