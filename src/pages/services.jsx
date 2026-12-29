import Header from "../components/header"
import Footer from "../components/footer"


export default function Services(){
    return(
        <div className="layout">
            <Header/>
            <div className="topic-container">
                <div className="info-container green-border">
                    <h1 className="container-title green">Services</h1>
                    <div className="card">
                        <img className="topic-img"src="src/assets/services.jpg" alt="services" />
                        <div className="info">
                            <p>At Little by Little Pediatric Dentistry, we offer a variety of services to care for your child’s mouth. If you have any questions or would like more information about how we can care for your child’s teeth and mouth</p>
                        </div>
                    </div>
                    <div className="card">
                        <img src="src/assets/service2.jpg" alt="gift-water-bottle   " />
                        <div className="info">
                            <h1 className="subtitle green-text">Pediatric Dentistry</h1>
                            <p>Here at Little by Little, we are proud to specialize in pediatric dentistry. Our entire staff is very good with children. We know and understand how children think, so we can start them off right. We want them to believe the dentist’s office is a good place instead of being scared of it. We take our time with all patients so they have an enjoyable visit.</p>
                            <p>Our dentists and entire staff understand the importance of good oral health for young children. They have specialized training in primary teeth. They are here to help protect and restore children’s teeth so that they can speak and eat easily and have a wonderful smile. They understand the growth and development of children’s teeth so they can start children off with good oral health.</p>
                        </div>
                    </div>
                    <div className="card">
                        <img className="topic-img" src="src/assets/services3.jpg" alt="services3"/>
                        <div className="info">
                            <h1 className="subtitle green-text">Special Needs</h1>
                            <p>Here at Little by Little Pediatric Dentistry, we are proud to provide dental services to patients with special needs.</p>
                            <p>Special needs patients require dental work too. They deserve to find a dentist and staff who are compassionate. They need a dentist who is understanding and able to work with them to ensure that their mouths are healthy. Our dentists have had special training with children who have special issues like cleft lip and palate, childhood cancer, autism, cerebral palsy, Down syndrome, and other genetic and medical disorders.</p>
                            <p>Our entire staff is dedicated to oral health. All of our staff members are filled with compassion and understanding. They love working with all children. We are able to provide the highest quality dental services only because of our amazing staff. Our office is wheelchair accessible, and we welcome all children. We believe that every child deserves to have an enjoyable visit, and we will do everything we can to ensure that the visit goes smoothly.</p>

                        </div>
                    </div>
                    <div className="card">
                        <img className="topic-img" src="src/assets/services4.jpg" alt="services4"/>
                        <div className="info">
                            <h1 className="subtitle green-text">Nitrous Oxide</h1>
                            <p>Nitrous oxide is a combination of two different gases–-oxygen and nitrous oxide. We administer the gas through a small mask placed over your child’s nose. The gas will make your child relax without the full effect of anesthesia.</p>
                            <p>Nitrous oxide is so commonly used that even the American Academy of Pediatric Dentistry recognizes it as an effective way to treat children. It is very mild and safe. Children will wake up quickly after we remove the mask.</p>
                            <p>If you want to use nitrous oxide on your child, you need to let us know if there have been any changes to his or her health or medical condition. If your child has any trouble breathing, let us know because the gas won’t be as effective. We also need to know if your child is taking any medications to make sure that there are no reactions.</p>
                        </div>
                    </div>
                    <div className="card">
                        <img className="topic-img" src="src/assets/services5.jpg" alt="services5" />
                        <div className="info">
                            <h1 className="subtitle green-text">Emergency</h1>
                            <p>We are here for you at Little by Little Pediatric Dentistry, especially during emergencies. It is very important to be prepared in case your child has an emergency. Even though we wish that they wouldn’t, emergencies do happen. Being educated and knowing what to do in an emergency can be the difference between losing and saving a tooth. You also need to know your dentist’s phone number.</p>
                            <p>If your child loses a permanent tooth, it is important to keep it wet until you get to the dentist. If possible, place it back into the socket. If that is too painful, have your child keep it between his or her cheek and gums or place it in milk to try to save it. Please do not put the tooth in your child’s mouth if you are concerned that he or she might swallow it.</p>
                            <p>In the case of a cracked tooth or bitten tongue or lip, always have your child rinse out his or her mouth with warm water. A warm compress will help reduce swelling. If your child has something stuck in his or her teeth, gently use floss to get it out. You shouldn’t try to remove it with something sharp. To avoid Reye’s syndrome, children should not be given aspirin for pain.</p>
                        </div>
                    </div>
                    <div className="card">
                        <img className="topic-img" src="src/assets/services6.jpg" alt="services6" />
                        <div className="info">
                            <h1 className="subtitle green-text">IV Sedation</h1>
                            <p>At Little by Little Pediatric Dentistry, we understand that a visit to the dentist can be an anxiety-inducing experience for children, especially for those who need more complex treatments. That’s why we offer IV sedation for pediatric dentistry in Jupiter, FL, providing a safe and calming option for your child’s dental care. Our goal is to ensure that every patient receives the care they need in a relaxed, stress-free environment.</p>
                            <p>IV sedation (intravenous sedation) involves administering medication directly into a vein, allowing your child to relax deeply while remaining responsive throughout their dental procedure. This method is ideal for children who experience extreme anxiety, have difficulty sitting still for long periods, or require extensive dental treatments.</p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer/>
        </div>
    )
}