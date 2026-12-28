import { useEffect, useState } from "react";
import { api } from "../lib/api.js";

function Records({ title, records, result }) {
  return (
    <section className="mt-8">
      <h2 className="text-2xl font-bold text-deep">{title}</h2>
      {records.length === 0 && <p className="mt-3">No records yet.</p>}
      {records.map((record) => (
        <div key={record.id} className="mt-4 rounded-2xl bg-white p-5 shadow">
          <p className="text-xl font-bold">{record[result]}</p>
          <p className="text-sm">{new Date(record.created_at).toLocaleString()}</p>
          <p className="mt-2">
            {Object.entries(record)
              .filter(([key]) => !["id", "user_id", "created_at", "model_version", "is_mock", result].includes(key))
              .map(([key, value]) => `${key.replace("_", " ")}: ${value}`)
              .join(" · ")}
          </p>
          {record.is_mock && <p className="font-bold text-earth">Test result, not real advice</p>}
        </div>
      ))}
    </section>
  );
}

export default function History() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/history").then(setData).catch((err) => setError(err.message));
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-4xl font-bold text-deep">My History</h1>
      {error && <p className="mt-4 text-red-700">{error}</p>}
      {data && (
        <>
          <Records title="Crop recommendations" records={data.crop} result="predicted_crop" />
          <Records title="Fertilizer recommendations" records={data.fertilizer} result="predicted_fertilizer" />
        </>
      )}
    </div>
  );
}