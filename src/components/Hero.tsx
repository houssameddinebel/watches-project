import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import heroWatch from "@/assets/hero-watch.jpg";

const Hero = () => {
  const navigate = useNavigate();
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroWatch})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
          <span className="text-gradient">CHRONOS</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-4 font-light tracking-wide">
          Timeless Elegance, Exquisite Craftsmanship
        </p>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          Discover the world's finest luxury timepieces. Each watch is a masterpiece 
          of Swiss precision and artisanal excellence.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            onClick={() => navigate("/collection")}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold tracking-wide transition-all duration-300 hover:shadow-[var(--shadow-gold)]"
          >
            Explore Collection
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={() => navigate("/appointment")}
            className="border-primary text-foreground hover:bg-primary hover:text-primary-foreground px-8 py-6 text-lg font-semibold tracking-wide transition-all duration-300"
          >
            Schedule Appointment
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
