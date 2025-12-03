import Logo from "../../../assets/logo.svg"
import { useNavigate } from "react-router-dom"
import { removeToken } from "../../../utils/auth.js"
import { useEffect, useState } from "react"

const HeaderDashBoard = () => {
    const navigate = useNavigate()
    const [usuario, setUsuario] = useState("")

    useEffect(() => {
        // Recupera o usuário salvo no login
        const userData = localStorage.getItem("usuario")
        if (userData) {
            setUsuario(JSON.parse(userData)) // se você salvou como objeto
        }
    }, [])

    async function logOut(e) {
        e.preventDefault()
        await removeToken()
        localStorage.removeItem("usuario") // limpa o usuário
        navigate("/login")
    }

    return (
        <div className="header-dashboard">
            <div className="logo">
                <img src={Logo} alt="logo" />
            </div>
            <div className="btn-header">
                <button type="button" onClick={logOut}>Sair</button>
                <div className="usuario">
                    {usuario ? `${usuario.nome} - ${usuario.apartamento}` : "Usuário"}
                </div>
            </div>
        </div>
    )
}

export default HeaderDashBoard