import jwt from "jsonwebtoken"

const senhaToken = "@CondoLog2025"

export async function createUserToken(usuario, req, res){
    const token = jwt.sign(
        {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
        },
        senhaToken,
        { expiresIn: "12h" }
    )
    
    res.status(200).json({
        sucess: true,
        statusCode: 200,
        messagem: "Você está autenticado",
        token: token,
        usuario_id: usuario.id
    })
}