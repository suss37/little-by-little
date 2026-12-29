import "../styles/footer.css";

export default function Footer(){
    return(
        <div className="footer">
            <div className="footer-info">
                <h1 className="footer-title">Contact</h1>
                Phone:
                <h4> (561) 770-3000</h4>
                Email:
                <h4>  mastermail@littlebylittlepd.com</h4>        
                Direction:
                <h4> 1405 FL A1AAlt #106, Jupiter, FL 33469</h4>
                    
            </div>
            <div className="footer-info">
                <h1 className="footer-title">Social Media</h1>
                <div className="links">
                    <a href="https://www.facebook.com/Little-by-Little-Pediatric-Dentistry-101516974563600/">
                        <img className="logos" src="src/assets/facebook.png" alt="facebook"/>
                    </a>
                    <a href="https://www.instagram.com/littlebylittlepediatric/">
                        <img className="logos"src="src/assets/instagram.png" alt="instagram"/>
                    </a>

                </div>
            </div>
        </div>
    )
}