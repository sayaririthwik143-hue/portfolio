export const Footer = () => {
  return (
    <footer className="py-10 border-t border-white/10 relative z-10 bg-black">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="text-2xl font-display font-bold tracking-tighter mb-4 md:mb-0">
          Sayari <span className="text-white/40">Rithwik</span>
        </div>
        
        <div className="text-white/40 text-sm">
          © {new Date().getFullYear()} Sayari Rithwik. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
