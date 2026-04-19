import { ArrowRight, BadgeCheck, Search } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const allProducts = [
  { name: "Plastic Injection Moulds", desc: "High-precision moulds for mass production of plastic components used across industries.", tag: "Injection Molding", category: "Precision Tooling", image: "/plastic injection .mp4" },
  { name: "Pressure Die Casting Dies", desc: "Dies for high-volume production of precision metal components from molten alloys.", tag: "Die Casting", category: "Precision Tooling", image: "/pressure die casting.mp4" },
  { name: "Press Tools", desc: "Tools for punching, blanking, forming and deep drawing of sheet metal components.", tag: "Forming", category: "Sheet Metal Tooling", image: "/special metals.mp4" },
  { name: "Jigs & Fixtures", desc: "Custom holding and positioning devices that ensure repeatability in machining operations.", tag: "Manufacturing Aid", category: "Manufacturing Aids", image: "/jigss.jpg" },
  { name: "Precision Machined Components", desc: "High-tolerance metal parts produced using advanced CNC machining capabilities.", tag: "CNC Machined", category: "CNC Components", image: "/special-metals-machined-components.jpg" },
  { name: "Coin Blanking Tools", desc: "Multi-cavity precision tools for high-volume coin blank production.", tag: "Specialised", category: "Special Purpose Tooling", image: "/plastic injection .mp4" },
  { name: "Niobium Cell Fixtures", desc: "Specialized fixtures for atomic energy research and superconducting applications.", tag: "Research", category: "Research Tooling", image: "/neobium cell fixtures.jpg" },
  { name: "Titanium Alloy Components", desc: "High-strength lightweight components for space and aviation applications.", tag: "Aerospace", category: "Aerospace Components", image: "/titanium-alloys.jpg" },
  { name: "Gauges & Measuring Tools", desc: "Precision inspection tools for maintaining manufacturing tolerances.", tag: "Inspection", category: "Quality Control", image: "/measuring tools.jpg" },
  { name: "Prototype Tooling", desc: "Rapid tooling solutions for product development and import substitution.", tag: "R&D", category: "Product Development", image: "/prototype tooling.jpg" }
];

const categories = [
  "All",
  "Precision Tooling",
  "Sheet Metal Tooling",
  "Manufacturing Aids",
  "CNC Components",
  "Special Purpose Tooling",
  "Research Tooling",
  "Aerospace Components",
  "Quality Control",
  "Product Development"
];

const Products = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const filtered = allProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-border/30">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold gradient-text">MSME Tools</Link>
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← Back to Home
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-up">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Catalog</span>
          <h1 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            All <span className="gradient-text">Products</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Browse our complete collection of MSME-certified tools and solutions.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4 animate-fade-up animate-fade-up-delay-1">
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tools..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full glass rounded-xl pl-11 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 bg-card/60"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-medium px-4 py-2 rounded-lg transition-all ${activeCategory === cat
                  ? "gradient-primary text-primary-foreground"
                  : "glass text-muted-foreground hover:text-foreground"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filtered.map((p, i) => (
            <div
              key={i}
              onClick={() => setSelectedProduct(p)}
              className="glass gradient-border hover-lift group cursor-pointer overflow-hidden animate-fade-up flex flex-col"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {/* Product Media (Auto detects Image or Video) */}
              <div className="w-full h-48 bg-muted/50 relative overflow-hidden">
                {p.image?.match(/\.(mp4|webm|ogg)$/i) ? (
                  <video
                    src={p.image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <BadgeCheck size={16} className="text-primary" />
                  <span className="text-xs font-medium text-primary">MSME Certified</span>
                  {p.tag && (
                    <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                      {p.tag}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold mb-2">{p.name}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{p.desc}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded">{p.category}</span>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                    View Details <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            No products found matching your search.
          </div>
        )}
      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          ></div>
          <div className="relative w-full max-w-4xl bg-card border border-border/50 rounded-2xl shadow-2xl overflow-hidden animate-fade-up grid grid-cols-1 md:grid-cols-2">
            
            {/* Modal Media */}
            <div className="w-full h-64 md:h-full bg-muted/30">
              {selectedProduct.image?.match(/\.(mp4|webm|ogg)$/i) ? (
                <video 
                  src={selectedProduct.image} 
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            {/* Modal Content */}
            <div className="p-8 flex flex-col h-full overflow-y-auto">
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-muted/50 hover:bg-muted text-foreground transition-colors"
                aria-label="Close modal"
              >
                ✕
              </button>
              
              <div className="flex items-center gap-2 mb-3">
                <BadgeCheck size={18} className="text-primary" />
                <span className="text-sm font-semibold text-primary">MSME Certified</span>
                <span className="ml-auto text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                  {selectedProduct.category}
                </span>
              </div>
              
              <h2 className="text-2xl font-black mb-4 pr-6 leading-tight">{selectedProduct.name}</h2>
              <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                {selectedProduct.desc}
              </p>
              
              <div className="bg-muted/30 rounded-xl p-4 mb-6 border border-border/50">
                <p className="text-sm font-semibold mb-1">Key Features:</p>
                <p className="text-sm text-foreground">{selectedProduct.tag}</p>
              </div>

              <div className="flex gap-3 mt-auto">
                <button className="flex-1 gradient-primary text-primary-foreground font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity">
                  Request Quote
                </button>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="flex-1 glass text-foreground font-semibold py-3 rounded-xl border border-border/50 hover:bg-muted/50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
