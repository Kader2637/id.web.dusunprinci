import { HomeHero } from "@/components/sections/HomeHero";
import {
  HomeBeritaKegiatanSection,
  HomeIntroductionSection,
  HomePotensiSection,
  HomeTamanEdukatifSection,
} from "@/components/sections/HomeEditorialSections";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeIntroductionSection />
      <HomePotensiSection />
      <HomeTamanEdukatifSection />
      <HomeBeritaKegiatanSection />
    </>
  );
}
