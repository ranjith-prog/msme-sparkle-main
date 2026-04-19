import { Search, MousePointerClick, Send } from "lucide-react";
import { useInView } from "../hooks/useInView";

const steps = [
  { icon: Search, title: "Browse Tools", desc: "Explore our curated collection of MSME tools and find what fits your business needs." },
  { icon: MousePointerClick, title: "Select Product", desc: "Compare features, pricing, and reviews to pick the perfect solution for your enterprise." },
  { icon: Send, title: "Submit Request", desc: "Complete a quick form and our team will process your purchase request within 24 hours." },
];

const HowItWorks = () => {
  const { ref, inView } = useInView();

  return (
    <section id="how-it-works" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0">
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] rounded-full bg-accent/5 blur-[120px]" />
      </div>

      <div className="relative container mx-auto px-4">
        <div className={`text-center mb-16 ${inView ? "animate-fade-up" : "opacity-0"}`}>
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Process</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Three simple steps to get started with MSME tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-px bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30" />

          {steps.map((s, i) => (
            <div key={i} className={`relative text-center ${inView ? `animate-fade-up animate-fade-up-delay-${i + 1}` : "opacity-0"}`}>
              <div className="relative z-10 w-16 h-16 mx-auto rounded-2xl gradient-primary flex items-center justify-center mb-6 glow-primary">
                <s.icon size={28} className="text-primary-foreground" />
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 text-xs font-bold text-primary/40">
                0{i + 1}
              </div>
              <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
