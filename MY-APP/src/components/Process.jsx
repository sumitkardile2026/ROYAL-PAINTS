
const steps = [
  {
    number: "01",
    title: "Contact Us",
    description: "Call or send us a WhatsApp enquiry."
  },
  {
    number: "02",
    title: "Discuss Your Needs",
    description: "Tell us about your property and painting requirements."
  },
  {
    number: "03",
    title: "Get a Quotation",
    description: "Discuss the work and request a suitable quotation."
  },
  {
    number: "04",
    title: "Start Painting",
    description: "Proceed with your painting project."
  }
];

function Process() {
  return (
    <section className="process section-space">
      <div className="container">

        <div className="section-heading">
          <div className="section-kicker">HOW IT WORKS</div>

          <h2>
            Your Painting Project, <span>Made Simple.</span>
          </h2>

          <p>
            Four simple steps to start your painting project with us.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((step) => (
            <div className="process-step" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Process;
