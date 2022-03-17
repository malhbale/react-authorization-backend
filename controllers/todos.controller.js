const Todo = require("../models/Todo.model");
const jwt = require("jsonwebtoken");

module.exports.todosController = {
  // Получение всех задач

  getAllTodos: async (req, res) => {
    try {
      const todos = await Todo.find();
      res.json(todos);
    } catch (e) {
      res.json(e);
    }
  },

  // Удаление задача

  deleteTodo: async (req, res) => {
    const { id } = req.params;

    try {
      const todo = await Todo.findById(id);

      if (todo.user.toString() === req.user.id) {
        await todo.remove();
        res.json("Задача удалена");
      }

      return req.status(401).json("Нет доступа");
    } catch (e) {
      return res.status(401).json("Ошибка");
    }
  },

  createTodo: async (req, res) => {
    const { text } = req.body;

    try {
      const todo = await Todo.create({
        user: req.user.id,
        text,
      });

      return res.json(todo);
    } catch (e) {
      return res.status(401).json("Неверный токен");
    }
  },
};
