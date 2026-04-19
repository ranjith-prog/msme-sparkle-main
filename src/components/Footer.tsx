const Footer = () => {
  return (
    <footer className="border-t border-border/30 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-1">
            <span className="text-lg font-bold gradient-text">MSME Tools</span>
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
              Government of India initiative empowering micro, small & medium enterprises.
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Our Tooling Services</h4>
            <ul className="space-y-2">
              {["Precision CNC Machining", "Die & Mould Making", "Jigs & Fixtures", "Aerospace Tooling"].map((l) => (
                <li key={l}>
                  <a href="/products" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Contact Details</h4>
            <ul className="space-y-3">
              <li className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="font-medium text-foreground">Address:</span>
                <span>MSME Tool Room (Indo-German Tool Room)<br/>Industrial Area, Phase-I<br/>New Delhi, 110020, India</span>
              </li>
              <li className="text-sm text-muted-foreground flex items-center gap-2">
                <span className="font-medium text-foreground">Phone:</span>
                <a href="tel:+911122334455" className="hover:text-primary transition-colors">+91 11 2233 4455</a>
              </li>
              <li className="text-sm text-muted-foreground flex items-center gap-2">
                <span className="font-medium text-foreground">Email:</span>
                <a href="mailto:info@msmetoolroom.in" className="hover:text-primary transition-colors">info@msmetoolroom.in</a>
              </li>
            </ul>
          </div>

          {/* Business Hours Column */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Business Hours</h4>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">Monday - Saturday</li>
              <li className="text-sm text-foreground font-medium mb-2">09:00 AM - 05:30 PM</li>
              <li className="text-sm text-muted-foreground mt-4">Sunday & Public Holidays</li>
              <li className="text-sm text-destructive font-medium">Closed</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} MSME Tools — Government of India. All rights reserved.
          </p>
          <div className="flex gap-4">
            {["Twitter", "LinkedIn", "GitHub"].map((s) => (
              <a key={s} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
