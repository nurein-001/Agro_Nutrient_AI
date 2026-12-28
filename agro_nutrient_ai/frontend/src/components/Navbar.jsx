import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Leaf, House, Info, Mail, LogIn, LogOut, LayoutDashboard, Sprout, FlaskConical, History, Settings, Menu, X } from "lucide-react";
import { logout } from "../lib/logout.js";

const publicLinks = [["Home", "/", House], ["About", "/about", Info], ["Contact", "/contact", Mail], ["Login", "/login", LogIn]];
const privateLinks = [["Dashboard", "/dashboard", LayoutDashboard], ["Crop", "/crop", Sprout], ["Fertilizer", "/fertilizer", FlaskConical], ["History", "/history", History], ["Settings", "/settings", Settings]];
const item = "flex items-center gap-2 rounded-xl px-4 py-2 transition hover:bg-white/15";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const loggedIn = Boolean(localStorage.getItem("token"));
  const links = loggedIn ? privateLinks : publicLinks;
  const home = useLocation().pathname === "/";

  return (
    <div className={`sticky top-0 z-50 ${home ? "" : "px-4 pt-3"}`}>
    <nav className={`flex flex-wrap items-center justify-between bg-deep px-6 py-4 text-white ${home ? "w-full" : "mx-auto max-w-[78rem] rounded-3xl"}`}>
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
          <Leaf className="text-gold" size={32} />
          <span>Agro<span className="text-gold">Nutrient</span> AI</span>
        </Link>
        <button className="xl:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-2 pt-4 text-lg xl:flex xl:w-auto xl:flex-row xl:pt-0`}>
          {links.map(([name, path, Icon]) => (
            <li key={path}>
              <NavLink to={path} end onClick={() => setOpen(false)}
                className={({ isActive }) => `${item} ${isActive ? "bg-white/20 font-bold" : ""}`}>
                <Icon size={18} /> {name}
              </NavLink>
            </li>
          ))}
          {loggedIn && <li><button onClick={logout} className={item}><LogOut size={18} /> Logout</button></li>}
        </ul>
      </nav>
    </div>
  );
}
