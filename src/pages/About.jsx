import "./About.css";

const pillars = [
  {
    num: "01",
    title: "Stručna edukacija",
    text: "Uz svaki uređaj obezbeđujemo kompletnu profesionalnu obuku — od pravilne upotrebe i bezbednosti, do postizanja maksimalnih rezultata kod klijenata.",
  },
  {
    num: "02",
    title: "Sopstveni saloni",
    text: "Posedujemo sopstveni lanac kozmetičkih salona. Svaki aparat iz naše ponude je testiran u realnim uslovima rada, što nam daje provereno i iskreno znanje.",
  },
  {
    num: "03",
    title: "Ovlašćeni servis",
    text: "Mondo 33 poseduje sopstveni ovlašćeni servis i kompletnu tehničku podršku, čime garantujemo sigurnost i kontinuitet u radu vašeg salona.",
  },
  {
    num: "04",
    title: "ALIMS sertifikati",
    text: "Svi uređaji iz naše ponude imaju odobrenje Agencije za lekove i medicinska sredstva Srbije (ALIMS), što potvrđuje njihovu bezbednost i dozvolu za upotrebu.",
  },
];

export default function About() {
  return (
    <main className="about-page">
      {/* ── Hero ── */}
      <section className="about-hero">
        <div className="container text-center">
          <span className="section-label">O NAMA</span>
          <h1 className="section-title">
            Znanje, iskustvo i <span className="gradient-text">sigurnost</span>
          </h1>
          <p className="section-subtitle">
            Mondo 33 — vaš pouzdani partner za profesionalnu estetsku opremu,
            edukaciju i podršku od prvog dana.
          </p>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section className="about-stats-strip">
        <div className="container">
          <div className="about-stats-row">
            <div className="about-stat-item">
              <span className="about-stat-num">25+</span>
              <span className="about-stat-label">Godina iskustva</span>
            </div>
            <div className="about-stat-divider" />
            <div className="about-stat-item">
              <span className="about-stat-num">200+</span>
              <span className="about-stat-label">Opremljenih salona</span>
            </div>
            <div className="about-stat-divider" />
            <div className="about-stat-item">
              <span className="about-stat-num">ALIMS</span>
              <span className="about-stat-label">Sertifikovani uređaji</span>
            </div>
            <div className="about-stat-divider" />
            <div className="about-stat-item">
              <span className="about-stat-num">100%</span>
              <span className="about-stat-label">Besplatna edukacija</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main intro ── */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=700&h=500&fit=crop"
                alt="Profesionalna estetska oprema"
                loading="lazy"
              />
            </div>
            <div className="about-text">
              <span className="section-label">KO SMO MI</span>
              <h2>Više od 25 godina uz estetsku industriju</h2>
              <p>
                Mondo 33 je kompanija specijalizovana za prodaju, edukaciju i
                podršku u radu sa svim tipovima laserskih i estetskih uređaja
                koji su zastupljeni u savremenoj kozmetologiji.
              </p>
              <p>
                Sa više od 25 godina iskustva u industriji, izgradili smo
                reputaciju pouzdanog partnera kako za početnike, tako i za
                iskusne profesionalce koji žele da unaprede svoje poslovanje.
              </p>
              <p>
                Naša prednost je što, pored distribucije uređaja, posedujemo i
                sopstveni lanac kozmetičkih salona. Zahvaljujući tome, svaki
                aparat je testiran u realnim uslovima rada — što nam omogućava
                da klijentima pružimo praktično, provereno i iskreno znanje.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Four pillars ── */}
      <section className="section about-pillars">
        <div className="container">
          <div className="text-center" style={{ marginBottom: "48px" }}>
            <span className="section-label">NAŠE VREDNOSTI</span>
            <h2 className="section-title">
              Principi koji nas <span className="gradient-text">vode</span>
            </h2>
          </div>
          <div className="pillars-grid">
            {pillars.map((p) => (
              <div className="pillar-card" key={p.num}>
                <div className="pillar-num">{p.num}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission quote ── */}
      <section className="about-mission">
        <div className="container text-center">
          <p className="about-mission-quote">
            Kontinuirano pratimo globalne trendove i razvoj tržišta, kako bismo
            našim klijentima obezbedili najkvalitetnije i najsavremenije
            aparate. Naša misija je da vam omogućimo siguran početak, stabilan
            rast i vrhunske rezultate u estetskoj industriji.
          </p>
          <span className="about-mission-tag">
            Mondo 33 — znanje, iskustvo i sigurnost na jednom mestu.
          </span>
        </div>
      </section>
    </main>
  );
}
