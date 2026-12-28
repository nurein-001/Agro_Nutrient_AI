import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Thermometer, Droplets, CloudRain, MapPin, TrendingUp, ChartColumn, Sprout, FlaskConical, Clock, ArrowRight } from "lucide-react";
import { api } from "../lib/api.js";
import { when, countBy } from "../lib/format.js";
import { Title, Empty, Tips, panel, lift, green, page } from "../components/ui.jsx";
import { Lines, Bars, green as leaf, gold, brown } from "../components/Charts.jsx";

const glass = "rounded-2xl bg-deep/70 p-4 backdrop-blur";

function Latest({ icon: Icon, title, value, path, image }) {
  return (
    <div className={`${panel} ${lift} relative overflow-hidden`}>
      <Title icon={Icon} text={title} />
      <p className="text-4xl font-bold capitalize text-forest">{value || "None yet"}</p>
      <Link to={path} className={`${green} mt-6`}>New check <ArrowRight size={18} /></Link>
      <div className="absolute bottom-0 right-0 h-32 w-32 rounded-tl-full bg-mint bg-cover bg-center"
        style={{ backgroundImage: `url(/images/${image})` }} />
    </div>
  );
}

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api("/api/profile"), api("/api/history")])
      .then(([profile, history]) => setData({ profile, ...history }))
      .catch((err) => setError(err.message));
  }, []);

  if (!data) return <p className="p-20 text-center">{error || "Loading your dashboard..."}</p>;

  const { profile, crop, fertilizer } = data;
  const last = crop[0] || {};
  const trend = crop.filter((r) => !r.is_mock).slice(0, 10).reverse()
    .map((r) => ({ name: new Date(r.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric" }), n: r.nitrogen, p: r.phosphorus, k: r.potassium }));
  const crops = countBy(crop, "predicted_crop");
  const fertilizers = countBy(fertilizer, "predicted_fertilizer");
  const recent = [
    ...crop.map((r) => ({ ...r, type: "Crop", result: r.predicted_crop })),
    ...fertilizer.map((r) => ({ ...r, type: "Fertilizer", result: r.predicted_fertilizer })),
  ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 8);

  return (
    <div className={page}>
      <section className="rounded-3xl bg-deep bg-[url('/images/hero-farm.jpg')] bg-cover bg-center text-white shadow-xl">
        <div className="flex min-h-[28rem] flex-col justify-between gap-10 rounded-3xl bg-black/20 p-4 md:p-6">
          <div className="flex flex-wrap gap-4">
            {[["Temperature", last.temperature, " °C", Thermometer], ["Humidity", last.humidity, "%", Droplets], ["Rainfall", last.rainfall, " mm", CloudRain]].map(([label, value, unit, Icon]) => (
              <div key={label} className={`${glass} flex items-center gap-3`}>
                <Icon size={32} />
                <div>
                  <p className="text-sm">{label}</p>
                  <p className="text-2xl font-bold">{value == null ? "--" : value + unit}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={`${glass} flex flex-wrap items-center justify-between gap-6`}>
            <div>
              <p className="flex items-center gap-2"><MapPin className="text-gold" size={20} /> {profile.lga || "Location not set"}{profile.state && `, ${profile.state}`}</p>
              <p className="text-3xl font-bold">Welcome, {profile.full_name}</p>
              <p className="text-sm">Values are from your latest crop check, not live sensors.</p>
            </div>
            <div className="flex divide-x divide-white/30">
              {[["pH", last.ph], ["N", last.nitrogen], ["P", last.phosphorus], ["K", last.potassium]].map(([label, value]) => (
                <div key={label} className="px-5 text-center">
                  <p>{label}</p>
                  <p className="text-3xl font-bold">{value ?? "--"}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Latest icon={Sprout} title="Latest crop" value={last.predicted_crop} path="/crop" image="crop.jpg" />
        <Latest icon={FlaskConical} title="Latest fertilizer" value={fertilizer[0]?.predicted_fertilizer} path="/fertilizer" image="fertilizer.jpg" />
      </section>

      <section className={panel}>
        <Title icon={TrendingUp} text="Soil nutrient trend" note="Nitrogen, phosphorus and potassium from your last 10 crop checks, oldest first" />
        {trend.length > 1
          ? <Lines data={trend} lines={[["n", "Nitrogen", leaf], ["p", "Phosphorus", gold], ["k", "Potassium", brown]]} />
          : <Empty icon={TrendingUp} text="Make at least two crop checks to see your trend." />}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        {[["Crop recommendations", crops, leaf, Sprout], ["Fertilizer recommendations", fertilizers, gold, FlaskConical]].map(([title, stats, color, Icon]) => (
          <div key={title} className={panel}>
            <Title icon={ChartColumn} text={title} note="How often each was recommended (latest 50 records)" />
            {stats.length ? <Bars data={stats} bars={[["count", "Times", color]]} /> : <Empty icon={Icon} text="No recommendations yet." />}
          </div>
        ))}
      </section>

      <section className={panel}>
        <div className="flex items-start justify-between">
          <Title icon={Clock} text="Recent activity" />
          <Link to="/history" className="font-bold text-forest underline">See all</Link>
        </div>
        {recent.length === 0 ? <Empty icon={Clock} text="Nothing yet." /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-mint/50"><tr><th className="p-3">Date and time</th><th className="p-3">Activity</th><th className="p-3">Result</th></tr></thead>
              <tbody>
                {recent.map((r) => (
                  <tr key={r.type + r.id} className="border-b hover:bg-mint/30">
                    <td className="p-3">{when(r.created_at)}</td>
                    <td className="p-3">{r.type} recommendation</td>
                    <td className="p-3 font-bold capitalize">{r.result}{r.is_mock && " (test)"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <Tips title="Get better results" items={[
        ["Test your soil", "Take samples from several parts of the field before entering values."],
        ["Use matching units", "Check that your soil test reports values the same way the form expects."],
        ["Confirm advice", "Speak with an agronomist before spending money on seed or fertilizer."],
      ]} />
    </div>
  );
}
