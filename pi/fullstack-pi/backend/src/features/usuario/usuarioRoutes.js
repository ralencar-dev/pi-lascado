import { Router } from "express";
import { criarUsuario, listarUsuarios } from "./usuarioController.js";

const router = Router()

router.post("/", criarUsuario)
router.get("/", listarUsuarios)

export default router;