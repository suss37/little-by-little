import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollReset from "./components/scroll_reset.jsx";
import FirstVisit from "./pages/first_visit.jsx";
import Services from "./pages/services.jsx";
import AboutUs from "./pages/about.jsx";
import Home from "./pages/home.jsx";


function App() {

    return (
        <BrowserRouter>
           <ScrollReset>
            <Routes>
                <Route path="/"  element={<Home/>} />
                <Route path="/about-us" element={<AboutUs/>}/>
                <Route path="/services" element={<Services/>}/>
                <Route path="/first-visit" element={<FirstVisit/>}/>    
            </Routes>
            </ScrollReset>
        </BrowserRouter>
    )
}


export default App
