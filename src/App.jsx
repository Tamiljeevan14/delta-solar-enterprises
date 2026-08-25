import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import ScrollToTop from "./components/ScrollToTop";
import FloatingContact from "./components/FloatingContact";

import Home from "./pages/Home";
import About from "./pages/About";
import Solutions from "./pages/Solutions";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import SolarSavings from "./pages/SolarSavings";
import WhyDeltaSolar from "./pages/WhyDeltaSolar";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>

      {/* Scroll to top whenever the page changes */}
      <ScrollToTop />

      <Routes>

        <Route element={<MainLayout />}>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/solutions"
            element={<Solutions />}
          />

          <Route
            path="/services"
            element={<Services />}
          />

          <Route
            path="/projects"
            element={<Projects />}
          />

          <Route
            path="/solar-savings"
            element={<SolarSavings />}
          />

          <Route
            path="/why-delta-solar"
            element={<WhyDeltaSolar />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

        </Route>

      </Routes>

      {/* Floating WhatsApp + Call buttons */}
      <FloatingContact />

    </BrowserRouter>
  );
}

export default App;