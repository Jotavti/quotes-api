const express = require("express");
const router = express.Router();

const quotesController = require("../controllers/quotes.controller");

router.get("/random", quotesController.getFraseAleatoria);
router.post("/favorites", quotesController.postFavorito);
router.get("/favorites", quotesController.getFavoritos);
router.delete("/favorites/:id", quotesController.deleteFavorito);

module.exports = router;