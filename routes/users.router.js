const { usersController } = require("../controllers/users.controller");

const { Router } = require("express");
const router = Router();

router.get("/users", usersController.getAllUsers);
router.post("/users", usersController.registerUser);
router.post("/authorization", usersController.authorization);

module.exports = router;
