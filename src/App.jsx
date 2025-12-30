import Hero from './components/Hero';
import MainSection from './components/MainSection';
import PhotoGallery from './components/PhotoGallery';
import SpecialText from './components/SpecialText';
import Footer from './components/Footer';

function App() {
    return (
        <div className="min-h-screen bg-deep-black">
            <Hero />
            <MainSection />
            <PhotoGallery />
            <SpecialText />
            <Footer />
        </div>
    );
}

export default App;
