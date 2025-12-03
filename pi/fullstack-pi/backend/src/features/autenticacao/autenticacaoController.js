import { usuarioModel } from "../../shared/database/associations.js"
import { createUserToken } from "../../shared/functions/createUserToken.js"
import bcrypt from "bcrypt"

export async function login(req, res, next) {
    const { email, senha } = req.body

    try {
        if(!email){
            const err = new Error("Campo email é obrigatório")
            err.statusCode = 400
            throw err
        }
        if(!senha){
            const err = new Error("Campo senha é obrigatório")
            err.statusCode = 400
            throw err
        }

        const usuario = await usuarioModel.findOne({where: {email}})
        if(!usuario){
            const err = new Error("Credenciais inválidas")
            err.statusCode = 401
            throw err
        }

        const comparaSenha = bcrypt.compareSync(senha, usuario.senha)
        if(!comparaSenha){
            const err = new Error("Credenciais inválidas")
            err.statusCode = 401
            throw err
        }

        await createUserToken(usuario, req, res)
    } catch (error) {
        next(error)
    }
}