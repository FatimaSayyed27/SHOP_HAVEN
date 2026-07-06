import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import Layout Component
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";

// Import Page Components
import HomePage from "./pages/HomePage/HomePage";
import MichaelKorsPage from "./pages/MichaelKorsPage/MichaelKorsPage";
import GucciPage from "./pages/GucciPage/GucciPage";
import ChanelPage from "./pages/ChanelPage/ChanelPage";
import DiorPage from "./pages/DiorPage/DiorPage";
import LVPage from "./pages/LVPage/LVPage";
import PradaPage from "./pages/PradaPage/PradaPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import CartPage from "./pages/CartPage/CartPage";

function App() {
  return (
    <Router>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/brands/michael-kors" element={<MichaelKorsPage />} />

          <Route path="/brands/gucci" element={<GucciPage />} />

          <Route path="/brands/chanel" element={<ChanelPage />} />

          <Route path="/brands/dior" element={<DiorPage />} />

          <Route path="/brands/lv" element={<LVPage />} />

          <Route path="/brands/prada" element={<PradaPage />} />

          <Route path="/login" element={<LoginPage />} />

          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;
