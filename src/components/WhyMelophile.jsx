
const benefits = [
  {
    number: "01",
    title: "Open 7 Days a Week",
    text: "Our classes are open throughout the week, giving students the flexibility to plan their learning around their schedule.",
  },
  {
    number: "02",
    title: "Truly Flexible Learning",
    text: "Learn without being restricted to only one or two fixed days each week.",
  },
  {
    number: "03",
    title: "Instruments Provided",
    text: "Practice and learn at Melophile without worrying about bringing your own instrument.",
  },
  {
    number: "04",
    title: "Learn, Practice & Grow",
    text: "Spend more time building your skills, improving your technique and becoming a confident musician.",
  },
  {
    number: "05",
    title: "Personal Guidance",
    text: "Get guidance based on your current level, learning pace and musical goals.",
  },
  {
    number: "06",
    title: "Music Exam Preparation",
    text: "Receive structured guidance and preparation to work towards music examinations and achieve your musical goals.",
  },
];

function WhyMelophile() {
  return (
    <section className="benefits" id="classes">
      <p className="eyebrow">Why Melophile</p>

      <h2>Learn with purpose, play with confidence.</h2>

      <div className="benefit-grid">
        {benefits.map((benefit) => (
          <article className="benefit-card" key={benefit.number}>
            <span>{benefit.number}</span>
            <h3>{benefit.title}</h3>
            <p>{benefit.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default WhyMelophile;
