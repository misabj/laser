import "./Testimonials.css";

const testimonials = [
  {
    text: '"Mondo 33 laser je potpuno transformisao naš salon. Klijenti su oduševljeni rezultatima, a investicija se vratila za samo 3 meseca."',
    name: "Marko P.",
    initial: "M",
    role: "Vlasnik salona",
  },
  {
    text: '"Edukacija koju smo dobili je bila izvanredna. Osećali smo se sigurno od prvog dana rada sa aparatom. Preporučujem svima!"',
    name: "Ana S.",
    initial: "A",
    role: "Kozmetičar",
  },
  {
    text: '"Servis i podrška su na najvišem nivou. Kad god nam je nešto trebalo, tim je bio tu da pomogne. Pravi partneri za posao."',
    name: "Stefan M.",
    initial: "S",
    role: "Direktor klinike",
  },
];

export default function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="container text-center">
        <span className="section-label">UTISCI</span>
        <h2 className="section-title">
          Šta kažu naši <span className="gradient-text">klijenti</span>
        </h2>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.initial}</div>
                <div className="author-info">
                  <span className="author-name">{t.name}</span>
                  <span className="author-role">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
