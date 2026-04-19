import { Shield, Award, Building2, Users } from "lucide-react";
import { useInView } from "../hooks/useInView";

const stats = [
  { icon: Building2, label: "Registered MSMEs", value: "1.2M+" },
  { icon: Users, label: "Active Users", value: "500K+" },
  { icon: Award, label: "Tools Deployed", value: "50+" },
  { icon: Shield, label: "Uptime", value: "99.9%" },
];

const TrustSection = () => {
  const { ref, inView } = useInView();

  return (
    <section id="trust" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="relative container mx-auto px-4 text-center">
        <div className={inView ? "animate-fade-up" : "opacity-0"}>
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-muted-foreground mb-6">
            <Shield size={14} className="text-primary" />
            Official Government Initiative
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Backed by the{" "}
            <span className="gradient-text">Government of India</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-12">
            All tools are developed and certified under the Ministry of MSME, ensuring reliability, security, and compliance.
          </p>
        </div>

        {/* Emblem-style glass card */}
        <div className={`glass glow-primary p-8 rounded-3xl max-w-md mx-auto mb-16 ${inView ? "animate-fade-up animate-fade-up-delay-2" : "opacity-0"}`}>
          <div className="w-20 h-20 mx-auto rounded-2xl gradient-primary flex items-center justify-center mb-4">
            <Shield size={36} className="text-primary-foreground" />
          </div>
          <h3 className="text-xl font-bold mb-1">MSME Certified</h3>
          <p className="text-sm text-muted-foreground">Ministry of Micro, Small & Medium Enterprises</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {stats.map((s, i) => (
            <div key={i} className={`glass p-6 rounded-2xl hover-lift ${inView ? `animate-fade-up animate-fade-up-delay-${i + 1}` : "opacity-0"}`}>
              <s.icon size={24} className="text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
