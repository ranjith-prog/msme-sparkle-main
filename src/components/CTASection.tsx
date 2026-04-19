import { ArrowRight } from "lucide-react";
import { useInView } from "../hooks/useInView";
import { Link } from "react-router-dom";

const CTASection = () => {
  const { ref, inView } = useInView();

  return (
    <section className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`relative glass glow-primary rounded-3xl p-12 md:p-16 text-center overflow-hidden max-w-4xl mx-auto ${inView ? "animate-fade-up" : "opacity-0"}`}>
          {/* Background glow */}
          <div className="absolute inset-0 gradient-primary opacity-10" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 blur-[100px] rounded-full" />

          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Start exploring{" "}
              <span className="gradient-text">MSME tools</span>{" "}
              today
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Join thousands of businesses already leveraging government-backed digital tools to grow and compete.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/products" className="gradient-primary text-primary-foreground font-semibold px-8 py-3.5 rounded-xl hover:opacity-90 transition-all hover:scale-105 inline-flex items-center gap-2">
                Browse Products <ArrowRight size={18} />
              </Link>
              <button className="glass hover-lift font-medium px-8 py-3.5 rounded-xl text-foreground border border-border/50 hover:border-primary/30">
                Create Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
