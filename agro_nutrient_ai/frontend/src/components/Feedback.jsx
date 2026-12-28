import { useState } from "react";
import { api } from "../lib/api.js";

export default function Feedback({ ids = {} }) {
  const [status, setStatus] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = event.target;
    try {
      await api("/api/feedback", { message: form.message.value, ...ids });
      form.reset();
      setStatus("Thank you for your feedback.");
    } catch (err) {
      setStatus(err.message);
    }
  }

  return (
    <form onSubmit={submit} className="mt-6">
      <label className="block font-bold">Give feedback
        <textarea name="message" required minLength={3} maxLength={1000} rows={3}
          className="mt-1 w-full rounded-xl border bg-white p-3 font-normal" />
      </label>
      <button className="mt-2 rounded-full bg-forest px-6 py-2 text-white">Send</button>
      {status && <p className="mt-2">{status}</p>}
    </form>
  );
}
