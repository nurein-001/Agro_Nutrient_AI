import { useEffect, useState } from "react";
import { Link } from "react-router";
import { History as HistoryIcon, Sprout, FlaskConical, Search, Calendar, ChartColumn } from "lucide-react";
import { api } from "../lib/api.js";
import { when } from "../lib/format.js";
import { Banner, Title, Empty, panel, lift, green, page } from "../components/ui.jsx";
import { Bars, green as leaf, gold } from "../components/Charts.jsx";

const hidden = ["id", "user_id", "created_at", "model_version", "is_mock"];

function Records({ title, icon, records, result, path }) {
  return (
    <section className={panel}>
      <Title icon={icon} text={title} note={`${records.length} shown`} />
      {records.length === 0 && (
        <>
          <Empty icon={icon} text="No records to show." />
          <p className="mt-4 text-center"><Link to={path} className={green}>New check</Link></p>
        </>
      )}
      <div className="space-y-4">
        {records.map((record) => (
          <article key={record.id} className={`${lift} rounded-2xl border border-mint bg-white p-4`}>
            <p className="text-2xl font-bold capitalize text-forest">{record[result]}</p>
            <p className="flex items-center gap-2 text-sm"><Calendar size={16} /> {when(record.created_at)}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-sm capitalize">
              {Object.entries(record).filter(([key]) => !hidden.includes(key) && key !== result).map(([key, value]) => (
                <span key={key} className="rounded-full bg-mint/60 px-3 py-1">{key.replace("_", " ")}: {value}</span>
              ))}
            </div>
            {record.is_mock && <p className="mt-2 font-bold text-earth">Test result, not real advice</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

export default function History() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [show, setShow] = useState("all");

  useEffect(() => {
    api("/api/history").then(setData).catch((err) => setError(err.message));
  }, []);

  const match = (records, key) => records.filter((r) => `${r[key]} ${r.crop || ""}`.toLowerCase().includes(search.toLowerCase()));

  // Checks per day, oldest first
  const days = {};
  if (data) {
    [...data.crop.map((r) => [r, "crop"]), ...data.fertilizer.map((r) => [r, "fertilizer"])]
      .sort((a, b) => new Date(a[0].created_at) - new Date(b[0].created_at))
      .forEach(([r, type]) => {
        const name = new Date(r.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric" });
        days[name] ||= { name, crop: 0, fertilizer: 0 };
        days[name][type] += 1;
      });
  }
  const activity = Object.values(days).slice(-14);

  return (
    <div className={page}>
      <Banner image="about.jpg" title="My History" text="View your past crop and fertilizer recommendations." />
      {error && <p className="text-red-700">{error}</p>}
      {!data && !error && <p className="text-center">Loading your history...</p>}
      {data && (
        <>
          <section className={panel}>
            <Title icon={ChartColumn} text="Your activity" note="Checks per day, last 14 active days" />
            {activity.length
              ? <Bars data={activity} bars={[["crop", "Crop", leaf], ["fertilizer", "Fertilizer", gold]]} />
              : <Empty icon={HistoryIcon} text="Your activity will appear after your first check." />}
          </section>

          <div className={`${panel} flex flex-wrap items-center gap-4`}>
            <label className="flex flex-1 items-center gap-2 rounded-full border px-4 py-2">
              <Search size={18} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by crop or fertilizer"
                aria-label="Search history" className="w-full bg-transparent outline-none" />
            </label>
            {["all", "crop", "fertilizer"].map((option) => (
              <button key={option} onClick={() => setShow(option)}
                className={`rounded-full px-5 py-2 font-bold capitalize ${show === option ? "bg-forest text-white" : "bg-mint"}`}>
                {option}
              </button>
            ))}
          </div>

          <div className={`grid items-start gap-6 ${show === "all" ? "lg:grid-cols-2" : ""}`}>
            {show !== "fertilizer" && <Records title="Crop recommendations" icon={Sprout} records={match(data.crop, "predicted_crop")} result="predicted_crop" path="/crop" />}
            {show !== "crop" && <Records title="Fertilizer recommendations" icon={FlaskConical} records={match(data.fertilizer, "predicted_fertilizer")} result="predicted_fertilizer" path="/fertilizer" />}
          </div>
        </>
      )}
    </div>
  );
}
