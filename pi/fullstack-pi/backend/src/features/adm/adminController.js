import { usuarioModel } from "../usuario/usuarioModel.js";
import { verifyToken } from "../../middlewares/verifyToken.js"
import { getUserByToken } from "../../shared/functions/getUserByToken.js"

export async function listarTodosPedidos(req, res, next) {
    try {
        const tokenUser = verifyToken(req, res, next)
        const admin = getUserByToken(tokenUser)

        if(admin.tipo !== "admin"){
            const err = new Error("Somente admins podem listar todos os pedidos")
            err.statusCode = 403
            throw err
        }

        
    } catch (error) {
        next(error)
    }
}