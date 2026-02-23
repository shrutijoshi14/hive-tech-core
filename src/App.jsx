import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Work from "./pages/Work";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ServiceDetail from "./pages/ServiceDetail";

function App() {
  return (
    <Routes>

      {/* 🔹 MAIN WEBSITE (Navbar + Footer) */}
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <main>
              <Home />
            </main>
            <Footer />
          </>
        }
      />

      <Route
        path="/services"
        element={
          <>
            <Navbar />
            <main>
              <Services />
            </main>
            <Footer />
          </>
        }
      />

      <Route
        path="/work"
        element={
          <>
            <Navbar />
            <main>
              <Work />
            </main>
            <Footer />
          </>
        }
      />

      <Route
        path="/about"
        element={
          <>
            <Navbar />
            <main>
              <About />
            </main>
            <Footer />
          </>
        }
      />

      <Route
        path="/contact"
        element={
          <>
            <Navbar />
            <main>
              <Contact />
            </main>
            <Footer />
          </>
        }
      />

      {/* 🔹 SERVICE DETAIL PAGE (NO Navbar, NO Footer) */}
      <Route path="/service/:id" element={<ServiceDetail />} />

    </Routes>
  );
}

export default App;
