const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());
app.use(require("./routes"));

// Подключение к базе данных Mongoose

mongoose
  .connect(process.env.MONGO_SERVER)
  .then(() => console.log("Установлено соединение с сервером MongoDB"))
  .catch(() => console.log("Ошибка соединения с сервером MongoDB"));

app.listen(PORT, () => {
  console.log(`hhtp://localhost:${PORT}`);
});
