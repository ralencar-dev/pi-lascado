import { useNavigate } from 'react-router-dom';
import Logo from "../../../assets/logo.svg"
import './styles.css';

export const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="head">
      <img src={Logo} className='logo' />
      <div className="buttons">
        <button className="btn-dashboard" onClick={() => navigate('/dashboard')}>Dashboard</button>
        <button className="btn-login" onClick={() => navigate('/login')}>ENTRAR</button>
      </div>
    </header>
  );
};