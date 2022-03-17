const User = require("../models/User.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports.usersController = {
  // Вывод всех пользователей
  getAllUsers: async (req, res) => {
    try {
      const users = await User.find();
      res.json(users);
    } catch (e) {
      res.json(e);
    }
  },

  // Регистрация пользователя

  registerUser: async (req, res) => {
    const { login, password } = req.body;

    try {
      const hash = await bcrypt.hash(
        password,
        Number(process.env.BCRYPT_ROUNDS)
      );

      const user = await User.create({ login: login, password: hash });

      res.json(user);
    } catch (e) {
      return res.status(400).json({
        error: "Ошибка при регистрации: " + e.toString(),
      });
    }
  },

  authorization: async (req, res) => {
    const { login, password } = req.body;

    try {
      // Поиск логина в базе полученного при авторизации
      const candidate = await User.findOne({ login });

      if (!candidate) {
        res.status(401).json("Неверный логин");
      }

      // Проверка на правильность пройдена

      const valid = await bcrypt.compare(password, candidate.password);

      if (!valid) {
        return res.status(401).json("Неверный пароль");
      }

      // Добавление токена

      const payload = {
        id: candidate._id,
        login: candidate.login,
      };

      const token = await jwt.sign(payload, process.env.SECRET_JWT_KEY, {
        expiresIn: "24h",
      });

      res.json({ token });
    } catch (e) {
      res.json(e);
    }
  },
};
