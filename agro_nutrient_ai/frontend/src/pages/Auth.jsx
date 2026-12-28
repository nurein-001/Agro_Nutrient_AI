import { useState } from "react";
import { Link } from "react-router";
import { User, Mail, Lock, Eye, EyeOff, Leaf, Sprout, FlaskConical, History, LoaderCircle, CircleAlert } from "lucide-react";
import { api } from "../lib/api.js";
import { green } from "../components/ui.jsx";

const benefits = [
  [Sprout, "Crop recommendations from your soil values"],
  [FlaskConical, "Fertilizer type suggestions for your crop"],
  [History, "Your past results saved in one place"],
];

export default function Auth({ register }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [visible, setVisible] = useState(false);
  const fields = [
    ...(register ? [["full_name", "Full name", "text", User, "Your full name"]] : []),
    ["email", "Email", "email", Mail, "you@example.com"],
    ["password", "Password", "password", Lock, register ? "At least 8 characters" : "Your password"],
  ];

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const values = Object.fromEntries(new FormData(event.target));
    try {
      if (register) await api("/api/auth/register", values);
      const data = await api("/api/auth/login", { email: values.email, password: values.password });
      localStorage.setItem("token", data.access_token);
      window.location.assign("/dashboard");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">
        {/* Picture side: auth.jpg, or hero-farm.jpg if there is none */}
        <div className="bg-deep bg-cover bg-center text-white"
          style={{ backgroundImage: "url(/images/auth.jpg), url(/images/hero-farm.jpg)" }}>
          <div className="flex h-full min-h-80 flex-col justify-end bg-gradient-to-t from-deep via-deep/70 to-deep/10 p-8 md:p-12">
            <Leaf className="text-gold" size={48} />
            <h3 className="mt-4 text-4xl font-bold">Smarter farming begins here</h3>
            <ul className="mt-6 space-y-3">
              {benefits.map(([Icon, text]) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="rounded-full bg-white/20 p-2"><Icon size={20} /></span> {text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form onSubmit={submit} className="self-center p-8 md:p-14">
          <h1 className="text-4xl font-bold text-deep">{register ? "Create your account" : "Welcome back"}</h1>
          <p className="mt-2 opacity-70">{register ? "Join AgroNutrient AI today." : "Log in to continue to your dashboard."}</p>

          {fields.map(([name, label, type, Icon, placeholder]) => (
            <label key={name} className="mt-5 block font-bold">
              {label}
              <span className="mt-1 flex items-center gap-3 rounded-2xl border border-forest/30 px-4 focus-within:ring-2 focus-within:ring-forest">
                <Icon size={20} className="text-forest" />
                <input name={name} type={name === "password" && visible ? "text" : type} required placeholder={placeholder}
                  minLength={register && name === "password" ? 8 : register && name === "full_name" ? 2 : undefined}
                  className="w-full bg-transparent py-4 font-normal outline-none" />
                {name === "password" && (
                  <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"}>
                    {visible ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                )}
              </span>
            </label>
          ))}

          {error && <p className="mt-4 flex gap-2 rounded-2xl bg-red-50 p-3 text-red-700"><CircleAlert /> {error}</p>}

          <button disabled={busy} className={`${green} mt-6 w-full py-4 text-lg`}>
            {busy && <LoaderCircle className="animate-spin" size={20} />}
            {register ? "Register" : "Log in"}
          </button>
          <p className="mt-5 text-center">
            {register ? "Already have an account? " : "New here? "}
            <Link to={register ? "/login" : "/register"} className="font-bold text-forest underline">
              {register ? "Log in" : "Create an account"}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
