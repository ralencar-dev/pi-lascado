import jwt from "jsonwebtoken"
import { getToken } from "../shared/functions/getToken.js"

export async function verifyToken(req, res, next) {
    try {
        if (!req.headers.authorization) {
            const err = new Error("O cabeçalho 'Authorization' é obrigatório e deve conter um Baerer Token")
            err.statusCode = 401
            throw err
        }

        const token = getToken(req)

        let verified
        try {
            verified = jwt.verify(token, '@CondoLog2025')
            console.log(verified)
        } catch (jwtError) {
            let message
            if (jwtError.name === "TokenExpiredError") {
                message = "Token expirado. Por favor, faça o login novamente"
            } else if (jwtError.name === "JsonWebTokenError") {
                message = "Token inválido. O token fornecido está mal formatado, corrompido ou não é confiável"
            } else {
                message = "Erro ao validar o token"
            }

            const err = new Error(message)
            err.statusCode = 401
            throw err
        }

        req.usuario = verified
        next()
    } catch (error) {
        next(error)
    }
}