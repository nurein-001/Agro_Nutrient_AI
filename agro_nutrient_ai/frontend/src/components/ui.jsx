export const panel = "rounded-3xl border border-mint bg-white p-6 shadow-lg";
export const lift = "transition duration-300 hover:-translate-y-1 hover:shadow-2xl";
export const green = "inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 font-bold text-white transition hover:bg-deep disabled:opacity-60";
export const page = "mx-auto max-w-7xl space-y-8 px-4 py-8";

export function Title({ icon: Icon, text, note }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="rounded-full bg-forest p-3 text-white"><Icon size={22} /></span>
      <div>
        <h3 className="text-xl font-bold text-deep">{text}</h3>
        {note && <p className="text-sm opacity-70">{note}</p>}
      </div>
    </div>
  );
}

// Farm photo with a green fade so the words stay readable
export function Banner({ image, title, text, children }) {
  return (
    <header className="overflow-hidden rounded-3xl bg-deep bg-cover bg-center text-white shadow-xl"
      style={{ backgroundImage: `url(/images/${image})` }}>
      <div className="min-h-64 bg-gradient-to-r from-deep via-deep/75 to-transparent px-6 py-14 md:px-12">
        <h1 className="max-w-2xl text-4xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-xl text-lg">{text}</p>
        {children}
      </div>
    </header>
  );
}

export function Empty({ icon: Icon, text }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-4 rounded-2xl bg-gradient-to-b from-white to-mint p-6 text-center">
      <span className="rounded-full bg-white p-5 text-forest shadow"><Icon size={40} /></span>
      <p>{text}</p>
    </div>
  );
}

export function Tips({ title, items }) {
  return (
    <section>
      <h3 className="mb-4 text-2xl font-bold text-deep">{title}</h3>
      <div className="grid gap-5 md:grid-cols-3">
        {items.map(([heading, text]) => (
          <div key={heading} className={`${panel} ${lift} border-b-4 border-b-gold`}>
            <h3 className="text-lg font-bold text-earth">{heading}</h3>
            <p className="mt-2">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
