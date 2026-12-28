import { useState } from "react";
import { Link, NavLink } from "react-router";
import { api } from "../lib/api.js";

const publicLinks = [["Home", "/"], ["About", "/about"], ["Contact", "/contact"], ["Login", "/login"]];
const privateLinks = [["Dashboard", "/dashboard"], ["Crop", "/crop"], ["Fertilizer", "/fertilizer"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const loggedIn = Boolean(localStorage.getItem("token"));
  const links = loggedIn ? privateLinks : publicLinks;

  async function logout() {
    try {
      await api("/api/auth/logout", {});
    } catch {
      // still log out on this device
    }
    localStorage.removeItem("token");
    window.location.assign("/");
  }

  return (
    <nav className="bg-deep text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-6 py-6">
        <Link to="/" className="text-3xl font-bold">AgroNutrient AI</Link>
        <button className="text-xl xl:hidden" onClick={() => setOpen(!open)}>Menu</button>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-6 pt-4 text-xl font-medium xl:flex xl:w-auto xl:flex-row xl:pt-0`}>
          {links.map(([name, path]) => (
            <li key={path}>
              <NavLink to={path} onClick={() => setOpen(false)} className="hover:underline">
                {name}
              </NavLink>
            </li>
          ))}
          {loggedIn && (
            <li><button onClick={logout}>Logout</button></li>
          )}
        </ul>
      </div>
    </nav>
  );
}