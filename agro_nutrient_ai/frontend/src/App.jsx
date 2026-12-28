import { Routes, Route, Navigate } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ProfileGate from "./components/ProfileGate.jsx";
import Home from "./pages/Home.jsx";
import Auth from "./pages/Auth.jsx";
import History from "./pages/History.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Recommend from "./pages/Recommend.jsx";
import Settings from "./pages/Settings.jsx";
import Contact from "./pages/Contact.jsx";
import { About, Privacy, Terms, Disclaimer } from "./pages/Info.jsx";

export default function App() {
  const loggedIn = Boolean(localStorage.getItem("token"));
  const guard = (page) => (loggedIn ? page : <Navigate to="/login" />);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/login" element={<Auth key="login" />} />
          <Route path="/register" element={<Auth key="register" register />} />
          <Route path="/dashboard" element={guard(<Dashboard />)} />
          <Route path="/crop" element={guard(<Recommend key="crop" type="crop" />)} />
          <Route path="/fertilizer" element={guard(<Recommend key="fertilizer" type="fertilizer" />)} />
          <Route path="/history" element={guard(<History />)} />
          <Route path="/settings" element={guard(<Settings />)} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />
      {loggedIn && <ProfileGate />}
    </div>
  );
}
