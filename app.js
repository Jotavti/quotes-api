const express = require("express");
const morgan = require ("morgan");

const quotesRouter= require("./src/routes/quotes.routes");

const app= express();

app.use(morgan("dev"));
app.use(express.json());

app.use("/api/v1/quotes", quotesRouter);

module.exports = app; 
console.log(typeof quotesRouter);
