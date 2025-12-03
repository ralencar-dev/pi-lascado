import './styles.css'
import Logo from '../../assets/logo.svg';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveToken } from '../../utils/auth';


const Login = () => {
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")

    async function loginSubmit(e) {
        e.preventDefault()

        const usuario = {
            email, senha
        }

        try {
            const res = await fetch("http://localhost:3333/api/v1/auth", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(usuario)
            })

            const data = await res.json()
            const token = data.token
            

            if(res.ok){
                alert("Login realizado com sucesso")
                setEmail("")
                setSenha("")
                await saveToken(token)
                navigate("/dashboard")
            } else {
                alert(`Error ${data.message}`)
            }
            

        } catch (error) {
            console.log(`Erro ao enviar dados:`, error)
        }
    }

    useEffect(() => {
        loginSubmit
    }, [])

    return (
        <div className="login">

            <form onSubmit={loginSubmit}>
                <img src={Logo} alt="logo" />
                <h1 className='logo'>CondoLog</h1>
                <label id='email'>Email</label>
                <input
                    type="email"
                    placeholder='exemplo@email.com'
                    name='email'
                    id='email'
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label id='senha'>Senha</label>
                <input
                    type="password"
                    placeholder='******'
                    name='senha'
                    id='senha'
                    onChange={(e) => setSenha(e.target.value)}
                />

                <button className='btn-entrar'>Entrar</button>
                <button className='cadastrar-link' type='button' onClick={() => navigate('/cadastro')}>Cadastrar</button>
            </form>


        </div>
    )
}

export default Login;