import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/10 blur-[100px] animate-glow-pulse" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />

      <div className="relative container mx-auto px-4 text-center max-w-4xl">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-muted-foreground mb-8">
            <Sparkles size={14} className="text-primary" />
            <span>Government of India Initiative</span>
          </div>
        </div>

        <h1 className="animate-fade-up animate-fade-up-delay-1 text-4xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-6 flex flex-col gap-2">
          Precision Engineering
          <span className="gradient-text">& Tooling Solutions</span>
        </h1>

        <p className="animate-fade-up animate-fade-up-delay-2 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Discover state-of-the-art MSME Tool Rooms designed to deliver high-quality moulds, dies, jigs, and CNC machined components for global industries.
        </p>

        <div className="animate-fade-up animate-fade-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/products" className="gradient-primary text-primary-foreground font-semibold px-8 py-3.5 rounded-xl hover:opacity-90 transition-all hover:scale-105 inline-flex items-center gap-2 glow-primary">
            Explore Products
            <ArrowRight size={18} />
          </Link>
          <button className="glass hover-lift font-medium px-8 py-3.5 rounded-xl text-foreground border border-border/50 hover:border-primary/30">
            Get Started
          </button>
        </div>

        {/* Hero Media Element */}
        <div className="mt-16 md:mt-20 relative animate-fade-up animate-fade-up-delay-4 max-w-4xl mx-auto">
          <div className="glass p-2 sm:p-4 rounded-[2rem] glow-primary shadow-2xl">
            <div className="relative rounded-[1.5rem] overflow-hidden border border-border/50 group">
              <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-overlay"></div>
              <img 
                src="/special-metals-machined-components.jpg" 
                alt="MSME Tool Room Precision Manufacturing" 
                className="w-full h-auto max-h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Floating badges */}
          <div className="absolute -top-6 -right-2 md:-right-6 glass p-4 rounded-2xl animate-float hidden sm:block z-20 shadow-xl border border-border/50">
            <div className="text-xs text-muted-foreground whitespace-nowrap">High Precision</div>
            <div className="text-lg font-bold text-foreground">Machining</div>
          </div>

          <div className="absolute -bottom-6 -left-2 md:-left-6 glass p-4 rounded-2xl animate-float hidden sm:block z-20 shadow-xl border border-border/50" style={{ animationDelay: "2s" }}>
            <div className="text-xs text-muted-foreground whitespace-nowrap">Government Certified</div>
            <div className="text-lg font-bold gradient-text">Tooling</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
