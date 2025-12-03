import './styles.css'
import caixa from '../../../assets/caixa.svg';
import clock from '../../../assets/clocl.svg';
import sino from '../../../assets/sino.svg';
import escudo from '../../../assets/escudo.svg';
import imagem from '../../../assets/image_2.png';
import { Header } from '../header';
import { Footer } from '../footer';
import { useNavigate } from 'react-router-dom';

export function Corpo() {
    const navigate = useNavigate()

    return (
        <>
            <Header />
            <div className="corpo">
                <div className="demo">
                    <div className='demo-left'>
                        <h1 className='title'>Revolucione as <b> entregas</b> de seu
                            condomínio</h1>

                        <p className='p-title'>facilite e torne ainda mais seguro o processo de recebimento de entregas.
                            Integração total entre entregadores, portaria e moradores.
                        </p>
                    </div>
                    <img src={imagem} alt="imagem" />
                </div>

                <div className="numeros">
                    <div className="valor">
                        <h1>98%</h1>
                        <p>Satisfação dos moradores</p>
                    </div>
                    <div className="valor">
                        <h1>50%</h1>
                        <p>Redução no tempo de espera</p>
                    </div>
                    <div className="valor">
                        <h1>100%</h1>
                        <p>Rastreabilidade de entregas</p>
                    </div>
                    <div className="valor">
                        <h1>24/7</h1>
                        <p>Monitoramento ativo</p>
                    </div>
                </div>

                <div className="sistema">
                    <h1>Como funciona o sistema</h1>
                    <p>Uma Soluçãocompleta que integra entregadores, portaria e moradores em
                        um fluxo seguro e eficiente</p>

                    <div className="boxs">
                        <div className="caixa">
                            <img src={caixa} alt="caixa" />
                            <h4>Gestao de entregas</h4>
                            <p>Uma Soluçãocompleta que integra entregadores, portaria e moradores em
                                um fluxo seguro e eficiente</p>
                        </div>
                        <div className="caixa">
                            <img src={sino} alt="sino" />
                            <h4>Notificações instatâneas</h4>
                            <p>Uma Soluçãocompleta que integra entregadores, portaria e moradores em
                                um fluxo seguro e eficiente</p>
                        </div>
                        <div className="caixa">
                            <img src={escudo} alt="escudo" />
                            <h4>Segurança Total</h4>
                            <p>Uma Soluçãocompleta que integra entregadores, portaria e moradores em
                                um fluxo seguro e eficiente</p>

                        </div>
                        <div className="caixa">
                            <img src={clock} alt="relogio" />
                            <h4>Economia de tempo</h4>
                            <p>Uma Soluçãocompleta que integra entregadores, portaria e moradores em
                                um fluxo seguro e eficiente</p>
                        </div>
                    </div>
                </div>

                <div className="comecar">
                    <h1>Pronto par transformar as entregas do seu condominio</h1>
                    <p>Comece agora a experiencia gratuita</p>

                    <input type="button" value="COMEÇAR" onClick={() => navigate('/cadastro')} />
                </div>

            </div>
            <Footer/>
        </>

    )
}