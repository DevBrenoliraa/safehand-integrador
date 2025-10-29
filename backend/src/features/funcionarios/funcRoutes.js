import { Router } from "express";
import { listarFuncionarios, criarFuncionario, deletarFuncionario, atualizarFuncionario } from "./funcControllers.js";

const routes = Router();

routes.get("/", listarFuncionarios); // http://localhost:3000/api/funcionarios
routes.post("/", criarFuncionario); // http://localhost:3000/api/funcionarios
routes.put("/:id", atualizarFuncionario); // http://localhost:3000/api/funcionarios/1
routes.delete("/:id", deletarFuncionario); // http://localhost:3000/api/funcionarios/1

export default routes;