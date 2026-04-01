import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CommandStructure from './components/CommandStructure';
import RecruitmentHub from './components/RecruitmentHub';
import StrengthMeter from './components/StrengthMeter';
import Archives from './components/Archives';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import './index.css';

function App() {
  return (
    <div style={{ backgroundColor: 'var(--aged-paper)', minHeight: '100vh' }}>
      <Navbar />
      <HeroSection />
      <StrengthMeter />
      <CommandStructure />
      <RecruitmentHub />
      <Archives />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
