import './styles.css';
import Logo from '../../assets/logo.svg';
import { useState } from 'react';
import { useNavigate } from "react-router-dom"
import { saveToken } from '../../utils/auth';

function Cadastro() {
    const navigate = useNavigate()

    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [tipo, setTipo] = useState("")
    const [apartamento, setApartamento] = useState("")
    const [bloco, setBloco] = useState("")
    const [telefone, setTelefone] = useState("")

    async function handleFormSubmit(e) {
        e.preventDefault()

        const usuario = {
            nome, email, senha, tipo, apartamento, bloco, telefone
        }
        try {
            const res = await fetch("http://localhost:3333/api/v1/usuarios", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(usuario)
            })

            const data = await res.json()
            const token = data.token

            if(res.ok){
                alert("Cadastro realizado com sucesso!")
                setNome("")
                setEmail("")
                setSenha("")
                setTipo("")
                setApartamento("")
                setBloco("")
                setTelefone("")
                await saveToken(token)
                navigate("/dashboard")
            } else {
                alert(`Error ${data.message}`)
            }

            
        } catch (error) {
            console.log(`Erro ao enviar dados:`, error)
        }
    }

    return (
        <div className="cadastro">
            <form onSubmit={handleFormSubmit}>
                <img className='logo' src={Logo} alt="logo" />
                <h1 className="logo logo-name">CondoLog</h1>
                <h2 className='logo logo-cadastro'>Cadastro</h2>

                <label>Tipo de conta</label>
                <select name="tipo" id="tipo" onChange={(e) => setTipo(e.target.value)} required>
                    <option value="">Selecione...</option>
                    <option value="morador">Morador</option>
                    <option value="admin">Porteiro</option>
                </select>

                <label>Nome Completo</label>
                <input
                    type="text"
                    placeholder="Ricardo Alencar"
                    name='nome'
                    id='nome'
                    onChange={(e) => setNome(e.target.value)}
                />

                <label>Email</label>
                <input
                    type="email"
                    placeholder="seu@email.com"
                    name='email'
                    id='email'
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label>Senha</label>
                <input
                    type="password"
                    placeholder="******"
                    name='senha'
                    id='senha'
                    onChange={(e) => setSenha(e.target.value)}
                />

                <div className="ap-bloc">
                    <label>Apartamento</label>
                    <input
                        type="number"
                        placeholder="100"
                        name='apartamento'
                        id='apartamento'
                        onChange={(e) => setApartamento(e.target.value)}
                    />

                    <label>Bloco</label>
                    <input
                        type="text"
                        placeholder="A"
                        name='bloco'
                        id='bloco'
                        onChange={(e) => setBloco(e.target.value)}
                    />
                </div>

                <label>Telefone</label>
                <input
                    type="text"
                    placeholder="(82) 99999-9999"
                    name='telefone'
                    id='telefone'
                    onChange={(e) => setTelefone(e.target.value)}
                />

                <button className="btn-cadastrar">Cadastrar</button>
            </form>
        </div>
    );
}

export default Cadastro;
