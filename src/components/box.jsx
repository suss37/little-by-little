import "../styles/box.css";
import {useNavigate} from "react-router-dom";


export default  function Box({children, color, link}){
    
    const navigate = useNavigate();


    return(
        
        <div className={`box ${color}`} onClick={() => navigate(`/${link}`)}>
            <img className="button-img" src={`src/assets/${children}.png`} alt={children} />
            {children}
        </div>
    )
}