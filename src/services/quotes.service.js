const fs = require("fs");
const path =require("path");

const filePath = path.join(__dirname, "../../data/favorites.json");

const leerFavoritos = () => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]");
  }
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
};

const guardarFavoritos = (favoritos) => {
  fs.writeFileSync(filePath, JSON.stringify(favoritos, null, 2));
};

const obtenerFraseAleatoria = async () => {
  const response =await fetch("https://zenquotes.io/api/random");

  if (!response.ok) {
    throw new Error("Error al contactar la API externa");
  }

  const data = await response.json();
  return {
    quote: data[0].q,
    author: data[0].a,
  };
};

const agregarFavorito = (quote, author) => {
  const favoritos = leerFavoritos();

  const nuevo = {
    id: Date.now(),
    quote,
    author,
    createdAt: new Date().toString(),
  };

  favoritos.push(nuevo);
  guardarFavoritos(favoritos);
  return nuevo;
};

const listarFavoritos = () => {
  return leerFavoritos();
};

const eliminarFavorito = (id) => {
  const favoritos = leerFavoritos();
  const index = favoritos.findIndex((f) => f.id === Number(id));

  if (index === -1) {
    return null;
  }

  const nuevoArray = favoritos.filter((f) => f.id !== Number(id));
  guardarFavoritos(nuevoArray);
  return true;
};

module.exports = {
  obtenerFraseAleatoria,
  agregarFavorito,
  listarFavoritos,
  eliminarFavorito,
};