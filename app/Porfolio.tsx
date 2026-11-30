import Navbar from "../components/navbar";
import FirstSection from "../components/firstsection";
import SecondSection from "../components/secondsection";
import MasteredTechSection from "../components/masteredtechsection";
import AboutMeSection from "../components/aboutmesection";
import OtherTechStack from "../components/othertechstack";
import SecondLastSection from "../components/2ndlastsection";
import ExperienceSection from "../components/experiencesection";
import RobotArmSection from "../components/robotarmsection";
import Footer from "../components/footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f5f7f4] flex flex-col">
      <Navbar />
      <FirstSection />
      <SecondSection />
			<ExperienceSection />
			<RobotArmSection />
			<MasteredTechSection />
			<AboutMeSection />
      <OtherTechStack />
			<SecondLastSection />
			<Footer />
    </main>
  );
}
