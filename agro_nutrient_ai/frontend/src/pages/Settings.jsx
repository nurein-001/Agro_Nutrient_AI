import { useEffect, useState } from "react";
import { Settings as Cog, User, ShieldCheck, Lock, Eye, EyeOff, Phone, MapPin, Mail } from "lucide-react";
import { api } from "../lib/api.js";
import { Banner, Title, Tips, panel, green, page } from "../components/ui.jsx";
import ProfileForm, { field } from "../components/ProfileForm.jsx";

export default function Settings() {
  const [profile, setProfile] = useState(null);
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = () => api("/api/profile").then(setProfile).catch((err) => setMessage(err.message));
  useEffect(() => { load(); }, []);

  async function changePassword(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    setMessage("");
    if (values.new_password !== values.confirm) return setMessage("New passwords do not match.");
    setBusy(true);
    try {
      await api("/api/profile/password", { current_password: values.current_password, new_password: values.new_password });
      alert("Password changed. Please log in again.");
      localStorage.removeItem("token");
      window.location.assign("/login");
    } catch (err) {
      setMessage(err.message);
      setBusy(false);
    }
  }

  const initials = profile?.full_name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  return (
    <div className={page}>
      <Banner image="crop.jpg" title="Settings" text="Manage your profile and account security." />

      {profile && (
        <section className={`${panel} flex flex-wrap items-center gap-6`}>
          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-forest text-3xl font-bold text-white">{initials}</span>
          <div>
            <h3 className="text-2xl font-bold text-deep">{profile.full_name}</h3>
            <p className="flex items-center gap-2"><Mail size={16} /> {profile.email}</p>
            <p className="flex items-center gap-2"><Phone size={16} /> {profile.phone || "No phone yet"}</p>
            <p className="flex items-center gap-2"><MapPin size={16} /> {profile.state ? `${profile.lga}, ${profile.state}` : "No location yet"}</p>
          </div>
        </section>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <section className={panel}>
          <Title icon={User} text="My profile" note="Your email cannot be changed here" />
          {profile && <ProfileForm profile={profile} onSaved={() => { setSaved(true); load(); }} />}
          {saved && <p className="mt-4 rounded-2xl bg-mint p-3 font-bold text-deep">Profile saved.</p>}
        </section>

        <section className={panel}>
          <Title icon={ShieldCheck} text="Security" note="Changing your password signs you out" />
          <form onSubmit={changePassword} className="space-y-4 font-bold">
            {[["current_password", "Current password"], ["new_password", "New password"], ["confirm", "Confirm new password"]].map(([name, label]) => (
              <label key={name} className="block">{label}
                <input name={name} type={visible ? "text" : "password"} required
                  minLength={name === "current_password" ? undefined : 8} className={field} />
              </label>
            ))}
            <button type="button" onClick={() => setVisible(!visible)} className="flex items-center gap-2 text-forest">
              {visible ? <EyeOff size={18} /> : <Eye size={18} />} {visible ? "Hide" : "Show"} passwords
            </button>
            {message && <p className="rounded-2xl bg-red-50 p-3 text-red-700">{message}</p>}
            <button disabled={busy} className={`${green} w-full`}><Lock size={18} /> Change password</button>
          </form>
        </section>
      </div>

      <Tips title="Keep your account safe" items={[
        ["Use a unique password", "Don't reuse the password from your email or bank."],
        ["Log out on shared devices", "Especially at a cyber cafe or on a friend's phone."],
        ["Keep details current", "Update your phone number and location when they change."],
      ]} />
    </div>
  );
}
