import {
    Navbar,
    Hero,
    PracticeAreas,
    Testimonials,
    Contact,
    Footer
} from "@/components/sections";
import {
    WhatsAppFloat,
    StickyCallBar,
    AccessibilityMenu,
    ScrollProgressBar,
    CustomCursor
} from "@/components/features";
import { TextReveal } from "@/components/ui/TextReveal";

function App() {
    return (
        <main className="bg-[#030303] text-white relative noise-bg">
            <ScrollProgressBar />
            
            <Navbar />
            <Hero />
            <PracticeAreas />
            <Testimonials />
            <Contact />
            <Footer />

            {/* Floating Widgets */}
            <WhatsAppFloat />
            <StickyCallBar />
            <AccessibilityMenu />
            <CustomCursor />
        </main>
    );
}

export default App;