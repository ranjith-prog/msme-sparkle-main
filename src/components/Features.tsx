import { Zap, IndianRupee, BadgeCheck, TrendingUp } from "lucide-react";
import { useInView } from "../hooks/useInView";

const features = [
  { icon: Zap, title: "Easy Adoption", desc: "Get started in minutes with intuitive interfaces designed for every business owner." },
  { icon: IndianRupee, title: "Cost Effective", desc: "Subsidized pricing and free tiers for eligible MSMEs under government schemes." },
  { icon: BadgeCheck, title: "Government Certified", desc: "Every tool meets stringent government standards for data security and quality." },
  { icon: TrendingUp, title: "Scalable Solutions", desc: "Tools that grow with your business, from sole proprietor to mid-size enterprise." },
];

const Features = () => {
  const { ref, inView } = useInView();

  return (
    <section id="features" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${inView ? "animate-fade-up" : "opacity-0"}`}>
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Why Choose Us</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Built for <span className="gradient-text">Growth</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Everything you need to digitize, optimize, and scale your MSME operations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {features.map((f, i) => (
            <div key={i} className={`glass gradient-border hover-lift p-6 text-center group ${inView ? `animate-fade-up animate-fade-up-delay-${i + 1}` : "opacity-0"}`}>
              <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <f.icon size={24} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
