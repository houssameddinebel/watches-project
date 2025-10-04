const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t border-border">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-display font-bold text-gradient mb-4">CHRONOS</h3>
            <p className="text-muted-foreground">
              Timeless elegance since 1885. The pinnacle of Swiss watchmaking excellence.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Collections</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Master Collection</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Classic Series</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sport Elegance</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Grand Complications</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Private Appointments</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Watch Servicing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Customization</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Trade-In Program</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Geneva, Switzerland</li>
              <li>+41 22 123 4567</li>
              <li>info@chronos.luxury</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border text-center text-muted-foreground">
          <p>&copy; 2025 Chronos Luxury Timepieces. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
