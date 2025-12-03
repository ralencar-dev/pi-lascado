import express from "express"
import cors from "cors"
import { conn } from "./config/sequelize.js"
import { errorHandler } from "./shared/error/errorHandler.js";
import './shared/database/associations.js'


import usuarioRoutes from "./features/usuario/usuarioRoutes.js"
import autenticacaoRoutes from "./features/autenticacao/autenticacaoRoutes.js"
import entregasRoutes from './features/entregas/entregasRoutes.js'

const app = express()

conn.sync().then(() => console.log("Banco de dados conectado")).catch((error) => console.log(error))


app.use(cors({
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    origin: "*",
    credentials: true
}))
app.use(express.json())

app.use("/api/v1/usuarios", usuarioRoutes)
app.use("/api/v1/auth", autenticacaoRoutes)
app.use("/api/v1/entregas", entregasRoutes)


app.use((req, res) => {
    res.status(404).json({
        sucess: false,
        statusCode: 404,
        message: "Rota não encontrada"
    })
})

app.use(errorHandler)

export default app;