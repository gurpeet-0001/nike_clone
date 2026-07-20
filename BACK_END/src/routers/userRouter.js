import express from "express";
import {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  loginUser,
  changePassword,
} from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.post("/create", createUser);
userRouter.get("/getall", getUsers);
userRouter.get("/:id/getone", getUser);
userRouter.put("/:id/update", updateUser);
userRouter.delete("/:id/delete", deleteUser);
userRouter.post("/login", loginUser);
userRouter.put("/:id/password", changePassword);

export default userRouter;
