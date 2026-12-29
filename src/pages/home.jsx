import video from "../videos/Less-1-Min-Video.mp4";
import Footer from "../components/footer";
import Box from "../components/box";
import Header from "../components/header";
import "../styles/home.css";

export default function Home(){
    return (
        <div className="home-container">
            
            <Header/>

            <div className="main-container">
                <div className="video">
                    <video autoPlay loop preload="auto" controls="true">
                        <source src={video} type="video/mp4" />
                    </video>
                </div>
                <div className="welcome">
                    <h1 className="title">Where little becomes a lot!</h1>
                    <p className="text">At Little by Little Pediatric Dentistry, your children’s smiles are important to us! We keep kids happy and healthy by focusing on providing exceptional service to promote bigger, brighter smiles. Our goal is to provide a pleasant and positive experience for both you and your children while focusing on your specific needs.</p>
                </div>
                <div className="boxes">
                    <Box color={"blue"} link={"first-visit"}>You first visit</Box>
                    <Box color={"green"} link={"services"}>Services</Box>
                    <Box color={"red"} link={"about-us"}>About us</Box>
                </div>
                
                <Footer/>
            </div>

        </div>
           
    )
}
