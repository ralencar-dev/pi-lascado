import { useState, useEffect } from "react";
import ReadMore from "../../../assets/read-more.svg";
import Produto from "../../../assets/produto.svg";

const API_URL = "http://localhost:3333/api/v1/entregas";

const Entregas = () => {
    const [entregas, setEntregas] = useState([]);
    const [formData, setFormData] = useState({
        codigoEntrega: "",
        bloco: "",
        transportadora: "",
        horario: Date.now(),
        status: "Aguardando Retirada",
    });

    useEffect(() => {
        async function fetchEntregas() {
            try {
                const response = await fetch(API_URL);
                const data = await response.json();
                setEntregas(data);
            } catch (error) {
                console.error("Erro ao buscar entregas:", error);
            }
        }
        fetchEntregas();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            const novaEntrega = await response.json();
            setEntregas([...entregas, novaEntrega]);
            setFormData({
                codigoEntrega: "",
                bloco: "",
                transportadora: "",
                horario: Date.now(),
                status: "Aguardando Retirada",
            });
        } catch (error) {
            console.error("Erro ao adicionar entrega:", error);
        }
    };

    const confirmarRetirada = async (id) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: "Retirada" }),
            });
            const entregaAtualizada = await response.json();
            setEntregas(entregas.map(e => e.id === id ? entregaAtualizada : e));
        } catch (error) {
            console.error("Erro ao confirmar retirada:", error);
        }
    };

    return (
        <>
            <div className="pesquisa">
                <div>
                    <input
                        type="text"
                        placeholder="Busca por produto, código ou apartamento..."
                    />
                    <button>
                        Total de entregas <img src={ReadMore} alt="read more" />
                    </button>
                </div>
            </div>

            <div className="form-cadastro">
                <h2>Cadastrar Nova Entrega</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="codigoEntrega"
                        placeholder="Código da entrega"
                        value={formData.codigoEntrega}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="bloco"
                        placeholder="Bloco / Apartamento"
                        value={formData.bloco}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="transportadora"
                        placeholder="Transportadora"
                        value={formData.transportadora}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="horario"
                        placeholder="Horário de chegada"
                        value={formData.horario}
                        onChange={handleChange}
                        required
                    />
                    <button type="submit">Adicionar Entrega</button>
                </form>
            </div>

            <div className="minhas-entregas">
                <h1>Minhas Entregas</h1>
                {entregas.map((item) => (
                    <div className="box-encomendas" key={item.id}>
                        <div className="header-box">
                            <h1>
                                <img src={Produto} alt="produto" /> Produto
                            </h1>
                            <div className="status">{item.status}</div>
                        </div>
                        <div className="cod-ap">
                            <p>Código: {item.codigoEntrega}</p>
                            <p>Bloco: {item.bloco}</p>
                        </div>
                        <div className="trans-che">
                            <p>Transportadora: {item.transportadora}</p>
                            <p>Chegou: {item.horario}</p>
                        </div>
                        <button
                            className="btn-confirmar-retirada"
                            onClick={() => confirmarRetirada(item.id)}
                        >
                            Confirmar Retirada
                        </button>
                    </div>
                ))}
            </div>
        </>
    );
};

export default Entregas;