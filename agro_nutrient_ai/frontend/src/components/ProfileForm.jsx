import { useState } from "react";
import { api } from "../lib/api.js";

const states = ["Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara"];

export const field = "mt-1 w-full rounded-xl border border-forest/30 bg-white p-3 font-normal outline-none focus:ring-2 focus:ring-forest";

export default function ProfileForm({ profile, onSaved }) {
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    try {
      await api("/api/profile", Object.fromEntries(new FormData(event.target)));
      onSaved();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4 font-bold">
      <label className="block">Full name
        <input name="full_name" defaultValue={profile.full_name} required minLength={2} className={field} />
      </label>
      <label className="block">Phone number
        <input name="phone" type="tel" defaultValue={profile.phone || ""} placeholder="08012345678" required className={field} />
      </label>
      <label className="block">State
        <select name="state" defaultValue={profile.state || ""} required className={field}>
          <option value="" disabled>Choose your state</option>
          {states.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label className="block">Local Government Area
        <input name="lga" defaultValue={profile.lga || ""} required minLength={2} className={field} />
      </label>
      {message && <p className="text-red-700">{message}</p>}
      <button className="w-full rounded-full bg-forest p-3 text-white">Save profile</button>
    </form>
  );
}
