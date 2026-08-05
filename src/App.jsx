import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Services from "./components/Services";
import Departments from "./components/Departments";
import Appointment from "./components/Appointment";
import Doctors from "./components/Doctors";
import Testimonals from "./components/Testimonals";
import HospitalMap from "./components/HospitalMap";
import AiAssistant from "./components/AiAssistant";
import About from "./components/About";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-white to-cyan-100">
      <Navbar />
      <Hero />
      <About/>
      <Features />
      <Services/>
      <Departments/>
      <Appointment/>
      <Doctors/>
      <Testimonals/>
      <HospitalMap/>
      <AiAssistant/>
      <Contact/>
    </div>
  );
}

export default App;