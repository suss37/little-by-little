import Footer from "../components/footer";
import Header from "../components/header";
import "../styles/about.css";


export default function AboutUs(){
    return(
        <div className="layout">
            <Header/>
            <div className="topic-container">
                <div className="info-container red-border">
                    <h1 className="container-title red">About Us</h1>
                    <div className="card">
                        <img className="topic-img" src="src/assets/about.jpg" alt="clinic"/>
                        <div className="info">
                            <p>Serving families from Palm Beach County, Martin County, and all surrounding cities around Jupiter, Florida.</p>
                            <p>Here at Little by Little Pediatric Dentistry, we are proud to specialize in pediatric dentistry. We truly believe in starting children off right when it comes to their dental health. It is our goal to ensure that each visit goes well so that they think of the dentist’s office as a good place. Our entire staff is wonderful with children, allowing them to relax while we care for their teeth.</p>
                        </div>
                    </div>
                </div>
                <div className="info-container red-border">
                    <h1 className="container-title red">Meet Our Doctors</h1>
                    <div className="card">
                        <img className="topic-img" src="src/assets/caroll.jpg" alt="dr-caroll" />
                        <div className="info">
                            <h2 className="subtitle">Meet Dr Caroll</h2>
                            <p>Dr. Karisa Carroll is a board-certified pediatric dentist and has been a Diplomate of the American Board of Pediatric Dentistry since 2017. She brings nine years of experience as a full-time pediatric dental associate at Growing Smiles of Voorhees in New Jersey, where she also held hospital privileges at Summit Surgical Center and completed oral rehabilitation for children under general anesthesia one day each week. Her experience with children goes back to her summers as a camp counselor and coach at Stony Brook University, where she ran sports for children ages 4 to 15.</p>
                            <p>Dr. Carroll earned her Bachelor of Arts in Chemistry, with a minor in Spanish, magna cum laude from St. Mary’s College of Maryland. There she captained the varsity soccer and lacrosse teams and was named an All American Academic Athlete and the CAC Female Scholar Athlete of the Year. She went on to earn her Doctor of Dental Surgery from the University of Maryland School of Dentistry, where she was a member of the Gorgas Odontological and Gamma Pi Delta honor societies, and then completed her Pediatric Dentistry Residency at St. Christopher’s Hospital for Children in Philadelphia.</p>
                        </div>
                    </div>
                    <div className="card">
                        <img className="topic-img"src="src/assets/rosario.jpg" alt="dr-rosario" />
                        <div className="info">
                            <h2 className="subtitle">Meet Dr Rosario</h2>
                            <p>Dr. Rosario Pinero-Correa’s experience as a dental professional, loving wife, and dedicated mother brings a combination of extensive education, compassion, and commitment to our patients. She truly believes that dental care begins at the Infant Stage, and she places a great deal of importance on giving prenatal and postnatal women the appropriate space at her practice for dental education and care through the Baby Club and a special baby room. Dr. Rosario also specializes in treating special needs patients and believes that establishing a home for dental care is key to oral health and disease prevention.s</p>
                            <p>Prior to moving to the United States, Dr. Rosario was a successful Pediatric Dentist in her native country of Venezuela. She earned her Doctorate in Dental Surgery through the prestigious International Dental Program at Loma Linda University in California. Additionally, she practiced 2 years in El Paso, Texas as a general dentist and attended Nova Southeastern University in southern Florida where she obtained her second pediatric dentistry certification. She also became a Diplomate of the American Board of Pediatric Dentistry in October of 2017.</p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer/>
        </div>
    )
}