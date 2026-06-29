import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Navbar from "./component/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Contact from "./pages/Contact";
import Hometwo from "./pages/Hometwo";
import About from "./pages/About";
import Alumni from "./pages/Alumni";
import Service from "./pages/Service";
import Newsone from "./pages/Newsone";
import Newstwo from "./pages/Newstwo";
import Typography from "./pages/Typography";
import ButtonReact from "./pages/ButtonReact";

import Get from "./pages/Get";
import Component from "./pages/DocCompone";
function App() {
  return (
    <BrowserRouter>
      <>
        <div>
          <Navbar />
          {/* <p>Home Page</p> */}
          <Routes>
            {/* Homepages */}
            <Route path="/" element={<Home />} />
            <Route path="/home2" element={<Hometwo />} />
            {/* pages */}
            <Route path="/about" element={<About />} />
            <Route path="/alumni" element={<Alumni />} />
            <Route path="/services" element={<Service />} />
            {/* contacts */}
            <Route path="/contact" element={<Contact />} />

            {/* news */}
            <Route path="/news1" element={<Newsone />} />
            <Route path="/news2" element={<Newstwo />} />

            {/* element */}
            <Route path="/Typography" element={<Typography />} />
            <Route path="/Bullet" element={<ButtonReact />} />

            {/* Docs */}
            <Route path="/docs/get-started" element={<Get />} />
            <Route path="/docs/component" element={<Component />} />
          </Routes>
        </div>
      </>
    </BrowserRouter>
  );
}

export default App;
