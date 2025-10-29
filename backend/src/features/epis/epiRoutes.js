import { Router } from "express";
import { listarEpis, criarEpi, atualizarEpi, deletarEpi } from "./epiControllers.js";

const routes = Router();

routes.get("/", listarEpis); // http://localhost:3000/api/epis
routes.post("/", criarEpi); // http://localhost:3000/api/epis
routes.put("/:id", atualizarEpi); // http://localhost:3000/api/epis/1
routes.delete("/:id", deletarEpi); // http://localhost:3000/api/epis/1

export default routes;