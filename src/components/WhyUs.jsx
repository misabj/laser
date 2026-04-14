import { FaBolt, FaMagic, FaShieldAlt, FaGraduationCap } from "react-icons/fa";
import "./WhyUs.css";

const features = [
  {
    icon: <FaBolt />,
    title: "Najnovija tehnologija",
    desc: "4D diode laseri sa četiri talasne dužine za maksimalnu efikasnost na svim tipovima kože.",
  },
  {
    icon: <FaMagic />,
    title: "Vrhunski rezultati",
    desc: "Do 40% uklanjanja dlaka već nakon prvog tretmana. Trajni rezultati za vaše klijente.",
  },
  {
    icon: <FaGraduationCap />,
    title: "Besplatna edukacija",
    desc: "Kompletna obuka za rad sa aparatom i sertifikat po završetku edukacije.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Garancija i servis",
    desc: "Potpuna garancija, brz servis i stalna tehnička podrška za vaš salon.",
  },
];

export default function WhyUs() {
  return (
    <section className="section why-us">
      <div className="container text-center">
        <span className="section-label">ZAŠTO MI</span>
        <h2 className="section-title">
          Ne samo aparat —<br />
          <span className="gradient-text">partnerstvo</span>
        </h2>

        <div className="features-grid">
          {features.map((feature, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
