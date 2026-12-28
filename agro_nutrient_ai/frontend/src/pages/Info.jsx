function Page({ title, sections }) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-bold text-deep">{title}</h1>
      {sections.map(([heading, text]) => (
        <section key={heading} className="mt-8">
          <h3 className="text-2xl font-bold text-earth">{heading}</h3>
          <p className="mt-2 text-lg">{text}</p>
        </section>
      ))}
    </div>
  );
}

export const About = () => (
  <Page title="About AgroNutrient AI" sections={[
    ["Why we started", "Many farmers choose crops and fertilizers without enough information about their soil."],
    ["The technology", "Machine learning models analyse soil and weather values to suggest a crop or a fertilizer type."],
    ["Our vision", "To make data-driven farming advice more accessible, especially to smallholder farmers in Nigeria."],
    ["Limitations", "The models only know the data they learned from and have not yet been agriculturally validated for every region."],
  ]} />
);

export const Privacy = () => (
  <Page title="Privacy Policy (draft)" sections={[
    ["What we collect", "Your name, email, phone number, state, LGA, the values you enter, your results and your feedback."],
    ["Why", "To run your account, give recommendations, show your history and improve the service."],
    ["Security", "Passwords are stored as hashes. A login token is kept in your browser until you log out."],
    ["Your choices", "You can edit your profile in Settings. Contact us to ask for a copy or deletion of your data."],
  ]} />
);

export const Terms = () => (
  <Page title="Terms of Use (draft)" sections={[
    ["Use of the service", "Provide accurate information and keep your password private."],
    ["Advice", "Recommendations are guidance only. You remain responsible for your farming decisions."],
    ["Changes", "The service and these terms may change as the project develops."],
  ]} />
);

export const Disclaimer = () => (
  <Page title="Disclaimer" sections={[
    ["Not professional advice", "Results are model predictions, not a guarantee of yield or success."],
    ["Before you act", "Confirm decisions with soil testing and a qualified agronomist. We do not yet recommend fertilizer quantities."],
  ]} />
);
