const quotesService = require("../services/quotes.service");

const getFraseAleatoria = async (req, res) => {
  try {
    const frase = await quotesService.obtenerFraseAleatoria();
    res.status(200).json(frase);
  } catch (error) {
    res.status(503).json({ message: "servicio externo no disponible." });
  }
};

const postFavorito = (req, res) => {
  const { quote, author } = req.body;

  if (!quote || !author) {
    return res.status(400).json({ message: "faltan campos obligatorios: quote y author" });
  }

  const favorito = quotesService.agregarFavorito(quote, author);
  res.status(201).json({ message: "agregado a favoritos", favorite: favorito });
};

const getFavoritos = (req, res) => {
  const favoritos = quotesService.listarFavoritos();
  res.status(200).json({ favorites: favoritos });
};

const deleteFavorito = (req, res) => {
  const { id } = req.params;
  const resultado = quotesService.eliminarFavorito(id);

  if (!resultado) {
    return res.status(404).json({ message: "favorito no encontrado" });
  }

  res.status(200).json({ message: "favorito eliminado correctamente" });
};

module.exports = {
  getFraseAleatoria,
  postFavorito,
  getFavoritos,
  deleteFavorito,
};