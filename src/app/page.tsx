import SmoothScroll from "@/components/SmoothScroll";
import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import Profile from "@/components/Profile";
import Arsenal from "@/components/Arsenal";
import Missions from "@/components/Missions";
import Heists from "@/components/Heists";
import Marquee from "@/components/Marquee";
import Contact from "@/components/Contact";
import Hud from "@/components/Hud";
import Reveals from "@/components/Reveals";
import SiteBg from "@/components/SiteBg";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Loader />
      <main className="main">
        <Hero />
        <Profile />
        <Arsenal />
        <Missions />
        <Heists />
        <Marquee />
        <Contact />
      </main>
      {/* Mounted after the sections so their scroll triggers measure pinned layout correctly */}
      <SiteBg />
      <Hud />
      <Reveals />
    </>
  );
}
