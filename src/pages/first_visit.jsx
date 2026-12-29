import Header from "../components/header"
import Footer from "../components/footer"

export default function FirstVisit(){
    return(
        <div className="layout"> 
            <Header/>

            <div className="topic-container">
                <div className="info-container blue-border">
                    <h1 className="container-title blue">New Patients</h1>
                    <div className="info-container">
                        <div className="card">
                            <img className="topic-img" src="src/assets/welcome.jpg" alt="welcome" />
                            <div className="info">
                                <p>At Little by Little Pediatric Dentistry, your children’s smiles are important to us! We keep kids happy and healthy by focusing on providing exceptional service to promote bigger, brighter smiles. Our goal is to provide a pleasant and positive experience for both you and your children while focusing on your specific needs. We understand how intimidating visiting a dentist for the first time can be for children. For this reason, we strive to have a welcoming and comfortable office for you and your children.</p>
                                <p>Prior to your children’s first visit, feel free to ask anyone on our staff any questions you have so they can answer them and help alleviate any concerns you have about coming to see the dentist. Our entire staff is here for you and your children during their appointment. We strive to have a welcoming and comfortable office for you and your children.</p>
                                <p>We will do everything we can to ensure your children have a good visit. We are here to answer any questions or alleviate any concerns before your children even sees the dentist!</p>
                                <h2 className="blue-text">Schedule You Consultation Today</h2>
                                <p>If you think your child may benefit from IV sedation for their pediatric dental procedure, don’t hesitate to contact us. At Little by Little Pediatric Dentistry, we’re here to answer all of your questions and ensure your child receives the best possible care. Call us at (561) 770-3000, or visit our contact page to schedule your appointment.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer/>
        </div>
    )
}