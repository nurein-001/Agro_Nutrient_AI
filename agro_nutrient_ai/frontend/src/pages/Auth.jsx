import { useState } from "react";
import { Link } from "react-router";
import { api } from "../lib/api.js";

export default function Auth({ register }) {
  const [error, setError] = useState("");
  const fields = [
    ...(register ? [["full_name", "Full name", "text"]] : []),
    ["email", "Email", "email"],
    ["password", "Password", "password"],
  ];

  async function submit(event) {
    event.preventDefault();
    setError("");
    const values = Object.fromEntries(new FormData(event.target));
    try {
      if (register) await api("/api/auth/register", values);
      const data = await api("/api/auth/login", { email: values.email, password: values.password });
      localStorage.setItem("token", data.access_token);
      window.location.assign("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto my-20 max-w-md rounded-3xl bg-white p-8 shadow-xl">
      <h1 className="text-3xl font-bold text-deep">{register ? "Create account" : "Welcome back"}</h1>
      {fields.map(([name, label, type]) => (
        <label key={name} className="mt-5 block font-bold">
          {label}
          <input name={name} type={type} required minLength={name === "password" && register ? 8 : undefined}
            className="mt-1 w-full rounded-xl border p-3 font-normal" />
        </label>
      ))}
      {error && <p className="mt-4 text-red-700">{error}</p>}
      <button className="mt-6 w-full rounded-full bg-forest p-3 text-lg font-bold text-white">
        {register ? "Register" : "Log in"}
      </button>
      <Link to={register ? "/login" : "/register"} className="mt-4 block text-center underline">
        {register ? "I already have an account" : "Create an account"}
      </Link>
    </form>
  );
}