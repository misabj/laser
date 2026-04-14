import Hero from "../components/Hero";
import PopularServices from "../components/PopularServices";
import WhyUs from "../components/WhyUs";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <PopularServices />
      <WhyUs />
      <Testimonials />
      <CTA />
    </main>
  );
}
