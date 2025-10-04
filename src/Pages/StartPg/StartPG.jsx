import { useNavigate } from 'react-router-dom';
import './StartPG.css';
//UI import
import Btn from '../../UI/Btn/Btn'
import Title from '../../UI/Title/Title'

function StartPG() {
  const navigate = useNavigate()
  return (
    <div className="start">
      <div className="start__title">
        <Title titleText ='Главное меню'/>
      </div>
      <div className="start__btn-container">
        <Btn btnText = 'Играть' onClick={()=>navigate('/game')}/>
        <Btn btnText = 'Добавить загадку'onClick={()=>navigate('/admin')}/>
      </div>
    </div>
  );
}

export default StartPG;
