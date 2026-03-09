import FloatingHearts from './components/FloatingHearts';
import HeroSection from './components/HeroSection';
import RomanticMessageSection from './components/RomanticMessageSection';
import PhotoMemoriesSection from './components/PhotoMemoriesSection';
import BirthdayCakeSection from './components/BirthdayCakeSection';
import LoveReasonsSection from './components/LoveReasonsSection';
import SurpriseSection from './components/SurpriseSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Persistent floating hearts background */}
      <FloatingHearts count={20} />

      {/* Page sections */}
      <main>
        <HeroSection />
        <RomanticMessageSection />
        <PhotoMemoriesSection />
        <BirthdayCakeSection />
        <LoveReasonsSection />
        <SurpriseSection />
      </main>

      <Footer />
    </div>
  );
}
