import { Routes, Route, Navigate } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Auth from "./pages/Auth.jsx";
import History from "./pages/History.jsx";

function ComingSoon() {
  return <p className="p-10 text-center">This page is coming soon.</p>;
}

export default function App() {
  const loggedIn = Boolean(localStorage.getItem("token"));

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Auth key="login" />} />
          <Route path="/register" element={<Auth key="register" register />} />
          <Route path="/history" element={loggedIn ? <History /> : <Navigate to="/login" />} />
          {["/dashboard", "/crop", "/fertilizer"].map((path) => (
            <Route key={path} path={path}
              element={loggedIn ? <ComingSoon /> : <Navigate to="/login" />} />
          ))}
          <Route path="*" element={<ComingSoon />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}