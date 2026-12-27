import { Link } from "react-router";

const columns = [
  ["Platform", [["How It Works", "/how-it-works"], ["Register", "/register"], ["Login", "/login"]]],
  ["Company", [["About", "/about"], ["Contact", "/contact"]]],
  ["Legal", [["Privacy Policy", "/privacy"], ["Terms of Use", "/terms"], ["Disclaimer", "/disclaimer"]]],
];

export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div>
          <p className="text-2xl font-bold">AgroNutrient AI</p>
          <p className="mt-3">Data-driven crop and fertilizer guidance for farmers.</p>
        </div>
        {columns.map(([heading, links]) => (
          <div key={heading}>
            <p className="font-bold">{heading}</p>
            {links.map(([name, path]) => (
              <Link key={path} to={path} className="mt-2 block hover:underline">{name}</Link>
            ))}
          </div>
        ))}
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-white/20 pt-6 text-sm">
        Recommendations are a guide. Confirm decisions with soil testing and an agronomist.
      </p>
    </footer>
  );
}