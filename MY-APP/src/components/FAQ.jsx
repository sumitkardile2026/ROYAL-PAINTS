
import { WHATSAPP_NUMBER } from "../constants";

const questions = [
  {
    question: "What painting services do you provide?",
    answer: "We provide interior painting, exterior painting, texture painting and putty work."
  },
  {
    question: "Do you paint houses and bungalows?",
    answer: "Yes. Our painting services are intended for homes, flats, bungalows and buildings."
  },
  {
    question: "How can I enquire about painting work?",
    answer: "Call us or fill out the enquiry form. Your details will be prepared as a WhatsApp message."
  },
  {
    question: "Where are you located?",
    answer: "Royal Painting Work is based in Jakhangaon, Maharashtra - 414103."
  },
  {
    question: "How much does painting work cost?",
    answer: "The quotation depends on the property, wall condition, area and type of painting. Contact us to discuss your requirements."
  }
];

function FAQ() {
  return (
    <section className="faq section-space">
      <div className="container faq-grid">

        <div className="faq-intro">
          <div className="section-kicker">HAVE QUESTIONS?</div>

          <h2>
            Frequently Asked <span>Questions.</span>
          </h2>

          <p>
            Find answers to common questions about our painting services.
          </p>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            className="btn btn-dark"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ask Us on WhatsApp ↗
          </a>
        </div>

        <div className="faq-list">
          {questions.map((item, index) => (
            <details className="faq-item" key={index}>
              <summary>
                {item.question}
                <span>+</span>
              </summary>

              <p>{item.answer}</p>
            </details>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;
