import BlackButton from "@/components/BlackButton";
import "@/css/BlogCta.css";

const CARDS = [
  {
    title: "Have a project in mind?",
    text: "Tell us what you are building. We will help you shape it into a brand, product or campaign that delivers.",
    cta: "Start a Project",
    href: "/contact",
  },
  {
    title: "Want to build with us?",
    text: "We are always looking for curious designers, developers and marketers who care about the craft.",
    cta: "View Open Roles",
    href: "/careers",
  },
];

export default function BlogCta() {
  return (
    <section className="blog-cta-section">
      <div className="blog-cta-grid">
        {CARDS.map((card) => (
          <div key={card.href} className="blog-cta-card">
            <h2 className="blog-cta-title">{card.title}</h2>
            <p className="blog-cta-text">{card.text}</p>
            <BlackButton text={card.cta} href={card.href} />
          </div>
        ))}
      </div>
    </section>
  );
}
