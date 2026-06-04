import Navbar from './components/Navbar';
import FloatingElements from './components/FloatingElements';
import HeroSection from './components/HeroSection';
import ProgressSection from './components/ProgressSection';
import ApproachSection from './components/ApproachSection';
import OfferingSection from './components/OfferingSection';
import CustomerReviewsSection from './components/CustomerReviewsSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-bg font-poppins">
      <Navbar />
      <FloatingElements />
      <main>
        <HeroSection />
        <ProgressSection />
        <ApproachSection />
        <OfferingSection />
        <CustomerReviewsSection />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
