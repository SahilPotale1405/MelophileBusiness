import { useState } from "react";
import "./Pricing.css";

// Owner-approved fees and savings; keep these values as provided.
const plans = [
  {
    id: "weekend",
    name: "Weekend",
    schedule: "Saturday–Sunday",
    inquiryName: "Weekend (Saturday–Sunday)",
    payments: [
      { duration: "Monthly", fee: "₹2,500" },
      { duration: "Quarterly", fee: "₹7,000", savings: "₹500" },
      { duration: "Half-Yearly", fee: "₹13,000", savings: "₹2,000" },
      { duration: "Annually", fee: "₹25,000", savings: "₹5,000" },
    ],
  },
  {
    id: "four-days",
    name: "4 Days / Week",
    inquiryName: "4 Days / Week",
    popular: true,
    payments: [
      { duration: "Monthly", fee: "₹3,000" },
      { duration: "Quarterly", fee: "₹8,200", savings: "₹800" },
      { duration: "Half-Yearly", fee: "₹15,500", savings: "₹2,500" },
      { duration: "Annually", fee: "₹30,000", savings: "₹6,000" },
    ],
  },
  {
    id: "unlimited",
    name: "All 7 Days",
    schedule: "Unlimited",
    inquiryName: "All 7 Days (Unlimited)",
    payments: [
      { duration: "Monthly", fee: "₹3,500" },
      { duration: "Quarterly", fee: "₹9,700", savings: "₹800" },
      { duration: "Half-Yearly", fee: "₹18,000", savings: "₹3,000" },
      { duration: "Annually", fee: "₹35,000", savings: "₹7,000" },
    ],
  },
];

function PricingCard({ plan }) {
  const [selectedDuration, setSelectedDuration] = useState("Monthly");
  const selectedPayment = plan.payments.find(
    (payment) => payment.duration === selectedDuration
  );

  const message = [
    "Hello Melophile, I am interested in joining the academy.",
    "",
    `Plan: ${plan.inquiryName}`,
    `Payment Duration: ${selectedPayment.duration}`,
    `Fees: ${selectedPayment.fee}`,
    "",
    "Please share more details.",
  ].join("\n");

  const whatsappUrl = `https://wa.me/919322210102?text=${encodeURIComponent(message)}`;

  return (
    <article
      className={`price-card${plan.popular ? " price-card--popular" : ""}`}
      aria-labelledby={`plan-${plan.id}`}
    >
      {plan.popular && <span className="pricing-badge">Most Popular</span>}

      <header className="pricing-plan-header">
        <h3 id={`plan-${plan.id}`}>{plan.name}</h3>
        {plan.schedule && <p>{plan.schedule}</p>}
      </header>

      <fieldset className="pricing-payments">
        <legend>Choose payment duration</legend>
        {plan.payments.map((payment) => {
          const selected = selectedDuration === payment.duration;
          const monthly = payment.duration === "Monthly";

          return (
            <label
              className={`pricing-payment${monthly ? " pricing-payment--monthly" : ""}${selected ? " is-selected" : ""}`}
              key={payment.duration}
            >
              <input
                type="radio"
                name={`duration-${plan.id}`}
                value={payment.duration}
                checked={selected}
                onChange={() => setSelectedDuration(payment.duration)}
              />
              <span className="pricing-payment-info">
                <span className="pricing-duration">{payment.duration}</span>
                {payment.savings && (
                  <span className="pricing-savings">Save {payment.savings}</span>
                )}
              </span>
              <strong className="pricing-amount">{payment.fee}</strong>
            </label>
          );
        })}
      </fieldset>

      <a
        className="pricing-cta"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Enquire on WhatsApp about ${plan.inquiryName}, ${selectedPayment.duration}, ${selectedPayment.fee} (opens in a new tab)`}
      >
        Enquire on WhatsApp <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

function Pricing() {
  return (
    <section className="pricing-section" id="pricing" aria-labelledby="pricing-title">
      <div className="pricing-heading">
        <p className="pricing-eyebrow">Class Fees</p>
        <h2 id="pricing-title">Start your musical journey.</h2>
        <p>
          Learn guitar or piano with flexible timings and instruments provided at
          no extra charge.
        </p>
      </div>

      <div className="pricing-plan-grid">
        {plans.map((plan) => (
          <PricingCard key={plan.id} plan={plan} />
        ))}
      </div>

      <div className="pricing-footer">
        <p>Flexible class timings: 10 am – 10 pm.</p>
        <a className="pricing-trial" href="#contact">
          Book a Free Trial <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export default Pricing;
