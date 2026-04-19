import { ArrowRight, BadgeCheck } from "lucide-react";
import { useInView } from "../hooks/useInView";
import { Link } from "react-router-dom";

const products = [
  { name: "MSME Registration Portal", desc: "Streamlined Udyam registration for businesses of all sizes with instant certificate generation.", tag: "Most Popular", large: true },
  { name: "Credit Facilitation Tool", desc: "AI-powered credit score analysis and loan matching for MSMEs.", tag: "New" },
  { name: "Market Access Platform", desc: "Connect with government procurement opportunities and tenders.", tag: "Trending" },
  { name: "Compliance Checker", desc: "Automated GST and regulatory compliance monitoring.", tag: "" },
  { name: "Skill Development Hub", desc: "Training modules for workforce upskilling and certification.", tag: "" },
];

const BentoGrid = () => {
  const { ref, inView } = useInView();

  return (
    <section id="products" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${inView ? "animate-fade-up" : "opacity-0"}`}>
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Our Products</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Top <span className="gradient-text">MSME Tools</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Curated suite of government-certified tools to accelerate your business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {products.map((p, i) => (
            <div
              key={i}
              className={`glass gradient-border hover-lift group cursor-pointer p-6 ${
                p.large ? "md:col-span-2 lg:col-span-2 md:row-span-2" : ""
              } ${inView ? `animate-fade-up animate-fade-up-delay-${i + 1}` : "opacity-0"}`}
            >
              <div className={`${p.large ? "h-full flex flex-col justify-between min-h-[280px]" : ""}`}>
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <BadgeCheck size={16} className="text-primary" />
                    <span className="text-xs font-medium text-primary">MSME Certified</span>
                    {p.tag && (
                      <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                        {p.tag}
                      </span>
                    )}
                  </div>
                  <h3 className={`font-bold mb-2 ${p.large ? "text-2xl md:text-3xl" : "text-lg"}`}>{p.name}</h3>
                  <p className={`text-muted-foreground ${p.large ? "text-base max-w-md" : "text-sm"}`}>{p.desc}</p>
                </div>

                <div className="mt-6">
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                    View Details <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-12 ${inView ? "animate-fade-up animate-fade-up-delay-5" : "opacity-0"}`}>
          <Link to="/products" className="glass hover-lift font-medium px-8 py-3 rounded-xl text-foreground border border-border/50 hover:border-primary/30 inline-flex items-center gap-2">
            View All Products <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
