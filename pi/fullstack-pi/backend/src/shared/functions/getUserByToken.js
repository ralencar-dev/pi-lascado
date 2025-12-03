import jwt from "jsonwebtoken"
import { usuarioModel } from "../database/associations.js"

export async function getUserByToken(token) {
    if (!token) {
        const err = new Error("Token de autenticação não fornecido")
        err.statusCode = 401
        throw err
    }

    try {
        const decoded = jwt.verify(token, "@CondoLog2025")
        if(!decoded.id) {
            const err = new Error("Formato de token inválido")
            err.statusCode = 401
            throw err
        }
        

        const usuario = await usuarioModel.findByPk(decoded.id, {
            attributes: {exclude: ["senha", "apartamento", "bloco"]}
        })
        
        if(!usuario){
            const err = new Error("Usuário não encontrado ou removido")
            err.statusCode = 401
            throw err
        }

        return decoded
    } catch (error) {
        throw error
    }
}