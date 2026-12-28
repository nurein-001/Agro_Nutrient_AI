import { useState } from "react";
import { Sprout, FlaskConical, LoaderCircle, CircleCheck, CircleAlert, RotateCcw, Sparkles } from "lucide-react";
import { api } from "../lib/api.js";
import { Banner, Title, Empty, Tips, panel, green, page } from "../components/ui.jsx";
import { field } from "../components/ProfileForm.jsx";
import Feedback from "../components/Feedback.jsx";

// [name, label, min, max]
const examples = {
  crop: { nitrogen: 90, phosphorus: 42, potassium: 43, ph: 6.5, temperature: 25, humidity: 80, rainfall: 200 },
  fertilizer: { nitrogen: 20, phosphorus: 20, potassium: 0, temperature: 30, humidity: 60, moisture: 40 },
};

const forms = {
  crop: {
    title: "Find the Most Suitable Crop for Your Soil",
    image: "crop.jpg",
    numbers: [
      ["nitrogen", "Nitrogen (N)", 0, 140],
      ["phosphorus", "Phosphorus (P)", 5, 145],
      ["potassium", "Potassium (K)", 5, 205],
      ["ph", "Soil pH", 3.5, 10],
      ["temperature", "Temperature (°C)", 8.8, 43.7],
      ["humidity", "Humidity (%)", 14.2, 100],
      ["rainfall", "Rainfall (mm)", 20.2, 298.6],
    ],
    choices: [],
  },
  fertilizer: {
    title: "Find the Right Fertilizer for Your Crop",
    image: "fertilizer.jpg",
    numbers: [
      ["nitrogen", "Nitrogen (N)", 0, undefined, "4 to 42"],
      ["phosphorus", "Phosphorus (P)", 0, undefined, "0 to 42"],
      ["potassium", "Potassium (K)", 0, undefined, "0 to 19"],
      ["temperature", "Temperature (°C)", -50, 60, "25 to 38"],
      ["humidity", "Humidity (%)", 0, 100, "50 to 72"],
      ["moisture", "Soil moisture", 0, 100, "25 to 65"],
    ],
    choices: [
      ["soil_type", "Soil type", ["Sandy", "Loamy", "Black", "Red", "Clayey"]],
      ["crop", "Crop", ["Maize", "Sugarcane", "Cotton", "Tobacco", "Paddy", "Barley", "Wheat", "Millets", "Oil seeds", "Pulses", "Ground Nuts"]],
    ],
  },
};

export default function Recommend({ type }) {
  const { title, image, numbers, choices } = forms[type];
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    numbers.forEach(([name]) => (values[name] = Number(values[name])));
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const data = await api(`/api/${type}/recommend`, values);
      setResult({ ...data, values });
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  const Icon = type === "crop" ? Sprout : FlaskConical;

  return (
    <div className={page}>
      <Banner image={image} title={title} text="Enter your soil and environmental values to get a prediction from our model." />

      <div className="grid gap-6 lg:grid-cols-5">
        <form onSubmit={submit} onReset={() => { setResult(null); setError(""); }} className={`${panel} lg:col-span-3`}>
          <Title icon={Icon} text="Soil information" note="All fields are required" />
          <div className="grid gap-4 sm:grid-cols-2">
            {choices.map(([name, label, options]) => (
              <label key={name} className="font-bold">{label}
                <select name={name} required defaultValue="" className={field}>
                  <option value="" disabled>Choose</option>
                  {options.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
            ))}
            {numbers.map(([name, label, min, max, trained]) => (
              <label key={name} className="font-bold">{label}
                <input name={name} type="number" step="any" min={min} max={max} required
                  placeholder={`e.g. ${examples[type][name]}`} className={field} />
                <span className="text-sm font-normal opacity-70">
                  {trained ? `Model learned from ${trained}` : `Allowed: ${min} to ${max}`}
                </span>
              </label>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button disabled={loading} className={`${green} flex-1`}>
              {loading ? <><LoaderCircle className="animate-spin" size={20} /> Analysing...</> : <><Sparkles size={20} /> Get recommendation</>}
            </button>
            <button type="reset" className="inline-flex items-center gap-2 rounded-full border-2 border-forest px-6 py-3 font-bold text-forest">
              <RotateCcw size={18} /> Reset
            </button>
          </div>
        </form>

        <section aria-live="polite" className={`${panel} lg:col-span-2`}>
          <Title icon={Sparkles} text="Your result" />
          {error && (
            <p className="flex gap-2 rounded-2xl bg-red-50 p-4 text-red-700"><CircleAlert /> {error}</p>
          )}
          {!result && !error && <Empty icon={Icon} text={loading ? "Analysing your values..." : "Fill the form to see your recommendation here."} />}
          {result && (
            <>
              <div className="rounded-2xl bg-mint p-6 text-center">
                <CircleCheck className="mx-auto text-forest" size={40} />
                <p>Recommended {type}{type === "fertilizer" && " (N-P-K ratio)"}</p>
                <p className="text-4xl font-bold capitalize text-deep">{result.recommendation[type]}</p>
                {result.is_mock && <p className="font-bold text-earth">Test result, not real advice</p>}
              </div>
              <h3 className="mt-6 font-bold">What you entered</h3>
              {Object.entries(result.values).map(([key, value]) => (
                <p key={key} className="flex justify-between border-b py-2 capitalize">
                  <span>{key.replace("_", " ")}</span><span>{value}</span>
                </p>
              ))}
              <p className="mt-4 text-sm">
                This is the model's prediction from the values above. It is a guide only. Confirm it with a soil test and an agronomist.
              </p>
              <Feedback key={result.id} ids={{ [`${type}_recommendation_id`]: result.id }} />
            </>
          )}
        </section>
      </div>

      <Tips title="Before you submit" items={[
        ["Use recent results", "Soil changes over time, so use values from a recent test."],
        ["Stay within range", "A model is less reliable for conditions unlike the data it learned from."],
        ["Check your history", "Every recommendation is saved so you can compare them later."],
      ]} />
    </div>
  );
}
