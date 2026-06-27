import Hero from "../components/Hero";
import ServiceTimes from "../components/ServiceTimes";
import Mandate from "../components/Mandate";
import FounderPreview from "../components/FounderPreview";
import Countdown from "../components/Countdown";
import HeroSlider from "../components/HeroSlider";
import TestimonialCarousel from "../components/TestimonialCarousel";


export default function Home() {
  return (
    <>
      <Hero />
      <HeroSlider />
      <Countdown />
      <ServiceTimes />
      <Mandate />
      <TestimonialCarousel />
      <FounderPreview />
    </>
  );
}