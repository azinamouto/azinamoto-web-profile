import { HeroSection } from '../sections/HeroSection';
import { FeaturedWorkSection } from '../sections/FeaturedWorkSection';
import { AchievementsSection } from '../sections/AchievementsSection';
import { AboutSection } from '../sections/AboutSection';
import { EngineeringLabSection } from '../sections/EngineeringLabSection';
import { TechMatrixSection } from '../sections/TechMatrixSection';
import { ContactSection } from '../sections/ContactSection';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturedWorkSection />
      <AchievementsSection />
      <AboutSection />
      <EngineeringLabSection />
      <TechMatrixSection />
      <ContactSection />
    </main>
  );
}
