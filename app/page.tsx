import HeroCarousel from "@/components/home/HeroCarousel";
import ExploreRentals from "@/components/home/ExploreRentals";
import BookingWidget from "@/components/booking/BookingWidget";
import { AppDownload, FeatureTrio, FleetCards, PopularCities, PressSection, WhyGrid } from "@/components/home/Sections";
import { FAQ } from "@/components/shared/Blocks";
import { homeFaqs } from "@/data/content";
import { cityPath, exploreCities } from "@/data/cities";
import { alt, img } from "@/data/images";

// Section order follows the reference site exactly.
export default function Home() {
  const slides = (["heroGhat", "heroAirport", "heroHighway"] as const).map((k) => ({ src: img(k, 2000), alt: alt(k) }));
  const explore = exploreCities.map((c) => ({
    name: c.name, state: c.state, href: cityPath(c.name), src: img(c.photo ?? "city", 700), alt: alt(c.photo ?? "city"),
  }));

  return (
    <>
      <HeroCarousel slides={slides} />
      {/* City search, overlapping the bottom of the slider */}
      <div className="wrap relative z-10 -mt-20 sm:-mt-24" id="book">
        <BookingWidget layout="bar" />
      </div>
      <FleetCards />
      <FeatureTrio />
      <WhyGrid />
      <ExploreRentals items={explore} />
      <PopularCities />
      <PressSection />
      <FAQ items={homeFaqs} />
      <AppDownload />
    </>
  );
}
