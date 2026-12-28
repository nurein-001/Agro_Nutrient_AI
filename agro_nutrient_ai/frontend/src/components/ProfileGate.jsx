import { useEffect, useState } from "react";
import { api } from "../lib/api.js";
import { logout } from "../lib/logout.js";
import ProfileForm from "./ProfileForm.jsx";

// Pop-up that stays until the farmer completes the profile
export default function ProfileGate() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api("/api/profile")
      .then((data) => !data.complete && setProfile(data))
      .catch(() => {});
  }, []);

  if (!profile) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/60 p-4">
      <div className="mx-auto my-8 max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <h3 className="text-2xl font-bold text-deep">Complete your profile</h3>
        <p className="mb-4">We need this before you can get recommendations.</p>
        <ProfileForm profile={profile} onSaved={() => window.location.reload()} />
        <button onClick={logout} className="mt-4 w-full underline">Log out</button>
      </div>
    </div>
  );
}
