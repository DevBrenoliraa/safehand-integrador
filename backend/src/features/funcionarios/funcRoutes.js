import { Router } from "express";
import { listarFuncionarios, criarFuncionario } from "./funcControllers";

const routes = Router();

routes.get("/", listarFuncionarios); // http://localhost:3000/api/funcionarios
routes.post("/", criarFuncionario); // http://localhost:3000/api/funcionarios

export default routes;