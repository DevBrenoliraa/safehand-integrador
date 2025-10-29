import express from "express";
import { listarUsuarios, criarUsuario, login, deletarUsuario, atualizarUsuario } from "./userControllers.js";

const router = express.Router();

router.get("/", listarUsuarios); // http://localhost:3000/api/usuarios
router.post("/cadastro", criarUsuario); // http://localhost:3000/api/usuarios/cadastro
router.post("/login", login); // http://localhost:3000/api/usuarios/login
router.put("/:id", atualizarUsuario); // http://localhost:3000/api/usuarios/1
router.delete("/:id", deletarUsuario); // http://localhost:3000/api/usuarios/1

export default router;
