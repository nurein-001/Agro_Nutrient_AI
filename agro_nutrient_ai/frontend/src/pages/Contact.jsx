import { Link } from "react-router";
import Feedback from "../components/Feedback.jsx";

const CONTACT_EMAIL = ""; // add your project email here

export default function Contact() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-4xl font-bold text-deep">Contact Us</h1>
      {CONTACT_EMAIL && <p className="mt-4">Email: <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a></p>}
      {localStorage.getItem("token") ? (
        <Feedback />
      ) : (
        <p className="mt-4"><Link to="/login" className="underline">Log in</Link> to send us feedback.</p>
      )}
    </div>
  );
}
