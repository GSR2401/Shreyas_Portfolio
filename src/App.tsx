import HeroSection from './sections/HeroSection';
import SystemsMarqueeSection from './sections/SystemsMarqueeSection';
import AboutSection from './sections/AboutSection';
import ExperienceSection from './sections/ExperienceSection';
import FeaturedProjectsSection from './sections/FeaturedProjectsSection';
import MoreProjectsSection from './sections/MoreProjectsSection';
import SkillsSection from './sections/SkillsSection';
import EducationSection from './sections/EducationSection';
import WritingSection from './sections/WritingSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';

function App() {
  return (
    <div id="top" style={{ overflowX: 'clip', background: '#0c0c0c' }}>
      <HeroSection />
      <SystemsMarqueeSection />
      <AboutSection />
      <ExperienceSection />
      <FeaturedProjectsSection />
      <MoreProjectsSection />
      <SkillsSection />
      <EducationSection />
      <WritingSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
