import express from "express";
import { listarUsuarios, criarUsuario, login } from "./userController.js";

const router = express.Router();

router.get("/", listarUsuarios); // http://localhost:3000/api/usuarios
router.post("/cadastro", criarUsuario); // http://localhost:3000/api/usuarios/cadastro
router.post("/login", login); // http://localhost:3000/api/usuarios/login

export default router;
