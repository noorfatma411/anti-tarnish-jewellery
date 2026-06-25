import HeroSection from "./components/HeroSection";
import TrustBadges from "./components/TrustBadges";
import ShopByCategory from "./components/ShopByCategory";
import BestSellers from "./components/BestSellers";
import FeedbackSection from "./components/FeedbackSection";
import FAQ from "./components/FAQ";

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen bg-[#FDFBF7]">
            <HeroSection />
            <TrustBadges />
            <ShopByCategory />
            <BestSellers />
            <FeedbackSection />
            <FAQ />
        </div>
    );
}
