import HeroSection from '@/components/HeroSection';
import DateSection from '@/components/DateSection';
import VenueSection from '@/components/VenueSection';
import SuggestionForm from '@/components/SuggestionForm';
import Gallery from '@/components/Gallery';
import FinalSection from '@/components/FinalSection';
import SectionDivider from '@/components/SectionDivider';
import AudioControl from '@/components/AudioControl';
import FallingPetals from '@/components/FallingPetals';
import { AudioProvider } from '@/lib/AudioContext';

export default function Home() {
  return (
    <AudioProvider>
      <FallingPetals count={55} speed={1.8} />
      <main>
        <HeroSection />
        <SectionDivider />
        <DateSection />
        <SectionDivider />
        <VenueSection />
        <SectionDivider />
        <SuggestionForm />
        <SectionDivider />
        <Gallery />
        <SectionDivider />
        <FinalSection />
      </main>
      <AudioControl />
    </AudioProvider>
  );
}
