import React from 'react';
import PageContainer from '../components/PageContainer';

const faqs = [
    { q: "How much is admission?", a: "Tickets are per person. Current prices are $12 for adults, $8 for children under 12. Children 3 and younger are free!" },
    { q: "How do I hear the movie?", a: "Tune your radio to 90.7FM! You can use your car radio or a portable one. Smartphone apps and Bluetooth will not work." },
    { q: "When should I arrive?", a: "The Box Office opens about 2 hours before showtime. We can sell out, so arriving early is a good idea!" },
    { q: "Do you take credit cards?", a: "Yes! We also accept Apple Pay, Google Pay, and Cash App, along with all major credit cards." },
    { q: "Can I bring dinner?", a: "Outside food and drink is discouraged, and deliveries are not permitted. Please visit our full-service snack bar!" },
    { q: "What if my car battery dies?", a: "This can happen in “run” mode instead of “accessory”. Notify a snack bar attendant and we’ll jump-start your car." },
    { q: "What if it rains?", a: "Our drive-in is open rain or shine. We only close for severe weather or heavy snow." },
];

const rules = [
    "Do not exceed 5mph.",
    "No re-entry.",
    "LIGHTS OUT! No headlights, brake lights, or running lights during the show.",
    "Friendly dogs are permitted, but must be leashed, cleaned up after, and not disruptive.",
    "Trucks, Vans, & SUVs must park in designated rows.",
    "Hatchbacks must be tied down to be level with the roof.",
    "Do not sit on top of vehicles.",
    "One parking space per vehicle. Place chairs & blankets in front of your vehicle.",
    "Be considerate. Keep radio volume reasonable. No loud or profane talking.",
    "Do not litter. Use the trash cans.",
    "No grilling, cooking, or open fires.",
    "Do not leave children unattended.",
];

const RulesPage: React.FC = () => {
  return (
    <PageContainer>
      <div className="text-center">
        <h1 className="text-7xl font-display text-brand-red" style={{ WebkitTextStroke: '2px #2E2E2E' }}>Policies & FAQ</h1>
        <p className="mt-4 text-xl text-brand-text max-w-2xl mx-auto">
            For first-timers or new customers. Please review our policies to ensure a pleasant and safe experience for all.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-5xl font-display text-brand-text border-b-4 border-brand-red pb-2 mb-6">Frequently Asked Questions</h2>
          <dl className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-brand-bg p-4 border-2 border-brand-text">
                <dt className="text-2xl font-display text-brand-red">{faq.q}</dt>
                <dd className="mt-2 text-brand-text text-lg">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="text-5xl font-display text-brand-text border-b-4 border-brand-blue pb-2 mb-6">Theater Policies</h2>
          <ul className="space-y-4 text-lg">
            {rules.map((rule, index) => (
              <li key={index} className="flex items-start">
                <svg className="flex-shrink-0 h-6 w-6 text-brand-red mt-1 mr-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-brand-text">{rule}</span>
              </li>
            ))}
          </ul>
           <div className="mt-8 bg-brand-yellow/50 border-2 border-brand-text text-brand-text px-4 py-3" role="alert">
            <strong className="font-bold uppercase">Important: </strong>
            <span className="block sm:inline">Management reserves the right to refuse service and revoke admission without a refund for disruptive or disrespectful behavior.</span>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};

export default RulesPage;