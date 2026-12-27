import { Link } from "react-router";

const stories = [
  ["about.jpg", "Farming starts with the soil",
    "Two farms side by side can have very different soil. Knowing your nitrogen, phosphorus, potassium and pH helps you decide what to plant, instead of relying on guesswork or what a neighbour grows."],
  ["crop.jpg", "Choose a crop that suits your land",
    "Enter your soil values, temperature, humidity and rainfall. Our model compares them with patterns it learned from agricultural data and suggests a suitable crop."],
  ["fertilizer.jpg", "Spend wisely on fertilizer",
    "The wrong fertilizer can waste money and leave crops short of nutrients. Tell us your soil and the crop you want to grow, and get a suggested fertilizer type."],
];

const tiles = [
  ["maize.jpg", "Maize"], ["rice.jpg", "Rice"], ["cotton.jpg", "Cotton"],
  ["banana.jpg", "Banana"], ["mango.jpg", "Mango"], ["coffee.jpg", "Coffee"],
  ["watermelon.jpg", "Watermelon"], ["soil.jpg", "Soil Health"], ["machine.jpg", "Mechanised Farming"],
];

const numbers = [["22", "crops in our crop model"], ["7", "fertilizer types"], ["7", "soil and weather inputs for crops"]];

const tips = [
  ["Test your soil", "Take samples from several spots in the field, not just one."],
  ["Keep records", "Note what you planted, what you applied and what you harvested."],
  ["Ask an expert", "Confirm important decisions with an agricultural extension officer."],
];

const steps = ["Create an account", "Enter your soil details", "AI analyses them", "Get your recommendation"];

const title = "text-center text-4xl font-bold text-deep";
const section = "mx-auto max-w-7xl px-6 py-20";
const button = "mt-8 inline-block rounded-lg px-8 py-4 text-lg font-bold";

export function HowItWorks() {
  return (
    <section className={section}>
      <h2 className={title}>How It Works</h2>
      <ol className="mt-10 grid gap-6 md:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step} className="rounded-xl bg-mint p-8 text-center text-lg">
            <p className="text-5xl font-bold text-earth">{i + 1}</p>
            <p className="mt-3">{step}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="bg-[url('/images/hero-farm.jpg')] bg-cover bg-center">
            <div className="flex min-h-screen flex-col items-center justify-center bg-black/50 px-6 text-center text-white">
                <h1 className="max-w-6xl text-6xl font-extrabold leading-tight md:text-8xl">
                Better soil decisions, better farming.
                </h1>
                <p className="mt-8 max-w-4xl text-2xl md:text-3xl">
                AgroNutrient AI helps farmers choose crops and fertilizers using soil and weather data.
                </p>          
                <Link to="/register" className={`${button} bg-forest`}>Get Started</Link>
        </div>
      </section>

      {stories.map(([image, heading, text], i) => (
        <section key={heading} className={i % 2 ? "bg-mint" : ""}>
          <div className={`${section} grid items-center gap-12 md:grid-cols-2`}>
            <img src={`/images/${image}`} alt={heading}
              className={`h-[28rem] w-full rounded-2xl object-cover ${i % 2 ? "md:order-2" : ""}`} />
            <div>
              <h2 className="text-4xl font-bold text-deep">{heading}</h2>
              <p className="mt-6 text-xl leading-relaxed">{text}</p>
            </div>
          </div>
        </section>
      ))}

      <section className={section}>
        <h2 className={title}>Explore Farming</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map(([image, name]) => (
            <div key={name} className="relative h-72 overflow-hidden rounded-xl">
              <img src={`/images/${image}`} alt={name} className="h-full w-full object-cover" />
              <p className="absolute inset-x-0 bottom-0 bg-black/60 p-4 text-2xl font-bold text-white">{name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-deep text-white">
        <div className={`${section} grid gap-10 text-center md:grid-cols-3`}>
          {numbers.map(([value, label]) => (
            <div key={label}>
              <p className="text-7xl font-bold">{value}</p>
              <p className="mt-2 text-xl">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <HowItWorks />

      <section className={section}>
        <h2 className={title}>Farming Tips</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tips.map(([heading, text]) => (
            <div key={heading} className="rounded-xl border p-8 shadow">
              <h3 className="text-2xl font-bold text-earth">{heading}</h3>
              <p className="mt-3 text-lg">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-mint px-6 py-24 text-center">
        <h2 className={title}>Start with what your soil is telling you</h2>
        <Link to="/register" className={`${button} bg-forest text-white`}>Create an Account</Link>
      </section>
    </>
  );
}