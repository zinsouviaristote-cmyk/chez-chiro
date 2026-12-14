import "./home.css";
import { Hero } from "@/components/home-r1/hero";
import { Story } from "@/components/home-r1/story";
import { Venue } from "@/components/home-r1/venue";
import { Cuisine } from "@/components/home-r1/cuisine";
import { Gallery } from "@/components/home-r1/gallery";
import { Ways } from "@/components/home-r1/ways";
import { Opening } from "@/components/home-r1/opening";
import { Guests } from "@/components/home-r1/guests";
import { Infos } from "@/components/home-r1/infos";
import { Closing } from "@/components/home-r1/closing";
import { HomeMotion } from "@/components/home-r1/home-motion";

// R2 grounds: hero (the room + the orange proof band) · white · night ·
// white · night · white · night · orange · white · orange · anthracite footer.
export default function HomePage() {
  return (
    <>
      <Hero />
      <Story />
      <Venue />
      <Cuisine />
      <Gallery />
      <Ways />
      <Opening />
      <Guests />
      <Infos />
      <Closing />
      <HomeMotion />
    </>
  );
}
