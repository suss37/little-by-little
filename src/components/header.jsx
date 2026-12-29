import { useNavigate } from "react-router-dom";
import abpd from "../assets/abpd.png";
import jupiter from "../assets/jupiter_mc.png";
import logo from "../assets/logo.png";

export default function Header(){
    const navigate = useNavigate();

    return(
        <div className="header" onClick={()=> navigate("/") }>
            <img className="logo" src={logo} alt="little_by_little logo" />
            <div className="certification-container">
                <img className="certification" src={jupiter} alt="jupiter_mc_logo" />
                <img className="certification" src={abpd} alt="abpd_logo" />
            </div>
        </div>
    )
}