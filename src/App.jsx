import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Founder from "./pages/Founder";
import History from "./pages/History";
import Sermons from "./pages/Sermons";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Ministries from "./pages/Ministries";
import Prayer from "./pages/Prayer";
import Events from "./pages/Events";
import Evangelism from "./pages/Evangelism";
import JoinUs from "./pages/JoinUs";
import Connect from "./pages/Connect";
import Giving from "./pages/Giving";
import Testimony from "./pages/Testimony";
import Counselling from "./pages/Counselling";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/history" element={<History />} />
        <Route path="/founder" element={<Founder />} />
        <Route path="/ministries" element={<Ministries />} />
        <Route path="/prayer" element={<Prayer />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/sermons" element={<Sermons />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/events" element={<Events />} />
        <Route path="/evangelism" element={<Evangelism />} />
        <Route path="/join-us" element={<JoinUs />} />
        <Route path="/connect" element={<Connect />} />
        <Route path="/giving" element={<Giving />} />
        <Route path="/testimony" element={<Testimony />} />
        <Route path="/counselling" element={<Counselling />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;