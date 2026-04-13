const router = require("express").Router();
const userController = require("../controllers/user.controller");
const {validateCreateUser}= require("../middlewares/validate.middleware");

router.get("/",userController.getAllUsers);
router.post("/",validateCreateUser,userController.createUser);
router.delete("/:id",userController.deleteUser);
router.post("/export",userController.exportUsers);
module.exports = router;